<script setup lang="ts">
import {
  forceCenter,
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
  forceX,
  forceY,
  type Simulation,
  type SimulationLinkDatum,
  type SimulationNodeDatum
} from 'd3-force'
import type { GraphDocNode, GraphEdge, GraphEntityNode, GraphEntityType, GraphGhostNode } from '~~/shared/types/graph'
import { entityCanvasColor, readGraphCanvasPalette, type GraphCanvasPalette } from '~/utils/graph/canvasPalette'

export interface SimNode extends SimulationNodeDatum {
  id: string
  label: string
  isGhost: boolean
  isEntity: boolean
  entityType?: GraphEntityType
  entityColor?: string | null
  isOrphan: boolean
  folderId: string | null
  degree: number
  radius: number
  doc?: GraphDocNode
  ghost?: GraphGhostNode
  entity?: GraphEntityNode
}

interface SimLink extends SimulationLinkDatum<SimNode> {
  kind: GraphEdge['kind']
  isGhost: boolean
  label?: string | null
}

const props = withDefaults(defineProps<{
  nodes: readonly GraphDocNode[]
  ghostNodes: readonly GraphGhostNode[]
  entities?: readonly GraphEntityNode[]
  edges: readonly GraphEdge[]
  /** Highlighted / centered node id (e.g. active document in Local Graph). */
  activeNodeId?: string | null
  /** Currently selected node id (inspector open). */
  selectedNodeId?: string | null
  /** Search query used to emphasize matching node labels. */
  searchQuery?: string
  /** Gently pull documents in the same folder toward shared radial anchors. */
  groupByFolder?: boolean
  /** Compact mode for the editor's right sidebar. */
  compact?: boolean
}>(), {
  entities: () => [],
  activeNodeId: null,
  selectedNodeId: null,
  searchQuery: '',
  groupByFolder: false,
  compact: false
})

const emit = defineEmits<{
  select: [node: SimNode | null]
  activate: [node: SimNode]
}>()

const containerRef = ref<HTMLElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)

let simulation: Simulation<SimNode, SimLink> | null = null
let simNodes: SimNode[] = []
let simLinks: SimLink[] = []
let rafId: number | null = null

// Camera transform (world -> screen: sx = wx * scale + tx).
const transform = { x: 0, y: 0, k: 1 }
let hoveredId: string | null = null
let draggedNode: SimNode | null = null
let isPanning = false
let pointerDownPos = { x: 0, y: 0 }
let lastPanPos = { x: 0, y: 0 }
let didDrag = false
let canvasWidth = 300
let canvasHeight = 240

function screenToWorld(sx: number, sy: number) {
  return {
    x: (sx - transform.x) / transform.k,
    y: (sy - transform.y) / transform.k
  }
}

function findNodeAt(sx: number, sy: number): SimNode | null {
  const { x, y } = screenToWorld(sx, sy)
  const hitPad = 6 / transform.k
  for (let i = simNodes.length - 1; i >= 0; i--) {
    const n = simNodes[i]
    if (!n) continue
    const dx = x - (n.x ?? 0)
    const dy = y - (n.y ?? 0)
    const r = n.radius + hitPad
    if (dx * dx + dy * dy <= r * r) return n
  }
  return null
}

function neighborSet(nodeId: string): Set<string> {
  const set = new Set<string>([nodeId])
  for (const l of simLinks) {
    const s = typeof l.source === 'object' ? l.source.id : String(l.source)
    const t = typeof l.target === 'object' ? l.target.id : String(l.target)
    if (s === nodeId) set.add(t)
    if (t === nodeId) set.add(s)
  }
  return set
}

type Palette = GraphCanvasPalette

function edgeStrokeColor(l: SimLink, isFocused: boolean, palette: Palette): string {
  if (isFocused) return palette.edgeHighlight
  if (l.kind === 'context_link') return palette.edgeContext
  return l.isGhost ? palette.edgeGhost : palette.edgeLink
}

function drawEdge(
  ctx: CanvasRenderingContext2D,
  l: SimLink,
  focusId: string | null,
  focusNeighbors: Set<string> | null,
  palette: Palette
) {
  const s = l.source as SimNode
  const t = l.target as SimNode
  if (s.x === undefined || s.y === undefined || t.x === undefined || t.y === undefined) return

  const isFocused = Boolean(focusNeighbors && focusNeighbors.has(s.id) && focusNeighbors.has(t.id) && (s.id === focusId || t.id === focusId))
  ctx.save()
  ctx.beginPath()
  if (l.kind === 'context_link') ctx.setLineDash([5, 3])
  else if (l.isGhost) ctx.setLineDash([2, 3])

  ctx.strokeStyle = edgeStrokeColor(l, isFocused, palette)
  ctx.lineWidth = (isFocused ? 1.6 : 1.0) / Math.sqrt(transform.k)
  if (focusNeighbors !== null && !isFocused) ctx.globalAlpha = 0.22

  ctx.moveTo(s.x, s.y)
  ctx.lineTo(t.x, t.y)
  ctx.stroke()

  const dx = t.x - s.x
  const dy = t.y - s.y
  const dist = Math.hypot(dx, dy)
  if (dist > t.radius + 8) {
    const ux = dx / dist
    const uy = dy / dist
    const tipX = t.x - ux * (t.radius + 2.5)
    const tipY = t.y - uy * (t.radius + 2.5)
    const arrowLen = (props.compact ? 5 : 6) / Math.sqrt(transform.k)
    const angle = Math.atan2(uy, ux)
    ctx.setLineDash([])
    ctx.beginPath()
    ctx.moveTo(tipX, tipY)
    ctx.lineTo(tipX - arrowLen * Math.cos(angle - Math.PI / 6), tipY - arrowLen * Math.sin(angle - Math.PI / 6))
    ctx.lineTo(tipX - arrowLen * Math.cos(angle + Math.PI / 6), tipY - arrowLen * Math.sin(angle + Math.PI / 6))
    ctx.closePath()
    ctx.fillStyle = ctx.strokeStyle
    ctx.fill()
  }
  ctx.restore()
}

function drawNodeShape(
  ctx: CanvasRenderingContext2D,
  n: SimNode,
  isEmphasized: boolean,
  palette: Palette
) {
  const x = n.x ?? 0
  const y = n.y ?? 0

  if (n.isEntity) {
    const r = n.radius
    ctx.beginPath()
    ctx.moveTo(x, y - r)
    ctx.lineTo(x + r, y)
    ctx.lineTo(x, y + r)
    ctx.lineTo(x - r, y)
    ctx.closePath()
    ctx.fillStyle = entityCanvasColor(n.entityType, n.entityColor)
    ctx.fill()
    ctx.strokeStyle = palette.nodeStroke
    ctx.lineWidth = 1.4 / Math.sqrt(transform.k)
    ctx.stroke()
    return
  }

  ctx.beginPath()
  ctx.arc(x, y, n.radius, 0, Math.PI * 2)

  if (n.isGhost) {
    ctx.fillStyle = palette.ghostFill
    ctx.fill()
    ctx.setLineDash([3, 2])
    ctx.strokeStyle = palette.ghostStroke
    ctx.lineWidth = 1.4 / Math.sqrt(transform.k)
    ctx.stroke()
    ctx.setLineDash([])
    return
  }

  ctx.fillStyle = isEmphasized
    ? palette.nodeActiveFill
    : (n.isOrphan ? palette.nodeOrphanFill : palette.nodeFill)
  ctx.fill()
  ctx.strokeStyle = palette.nodeStroke
  ctx.lineWidth = 1.5 / Math.sqrt(transform.k)
  ctx.stroke()
}

function drawNodeLabel(
  ctx: CanvasRenderingContext2D,
  n: SimNode,
  isStrong: boolean,
  palette: Palette
) {
  const fontSize = (props.compact ? 10.5 : 11.5) / Math.max(0.75, Math.min(transform.k, 1.4))
  ctx.font = `${isStrong ? 500 : 400} ${fontSize}px Inter, system-ui, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  ctx.fillStyle = n.isGhost ? palette.labelMuted : palette.labelText
  const maxChars = props.compact ? 22 : 30
  const text = n.label.length > maxChars ? `${n.label.slice(0, maxChars - 1)}…` : n.label
  ctx.fillText(text, n.x ?? 0, (n.y ?? 0) + n.radius + 4 / Math.sqrt(transform.k))
}

function drawNode(
  ctx: CanvasRenderingContext2D,
  n: SimNode,
  focusNeighbors: Set<string> | null,
  q: string,
  palette: Palette
) {
  if (n.x === undefined || n.y === undefined) return
  const isStrong = n.id === props.activeNodeId || n.id === props.selectedNodeId
  const matchesSearch = q.length > 0 && n.label.toLowerCase().includes(q)
  const highlighted = isStrong || n.id === hoveredId || matchesSearch
  const dimmed = (focusNeighbors !== null && !focusNeighbors.has(n.id)) || (q.length > 0 && !matchesSearch)

  ctx.save()
  if (dimmed) ctx.globalAlpha = 0.2

  drawNodeShape(ctx, n, isStrong || matchesSearch, palette)

  if (highlighted) {
    ctx.beginPath()
    ctx.arc(n.x, n.y, n.radius + 3.2 / Math.sqrt(transform.k), 0, Math.PI * 2)
    ctx.strokeStyle = palette.selectedRing
    ctx.lineWidth = (isStrong ? 1.6 : 1.0) / Math.sqrt(transform.k)
    ctx.stroke()
  }

  if (props.compact || transform.k >= 0.75 || highlighted || n.degree >= 3) {
    drawNodeLabel(ctx, n, isStrong, palette)
  }
  ctx.restore()
}

function draw() {
  const canvas = canvasRef.value
  const ctx = canvas?.getContext('2d')
  if (!canvas || !ctx) return

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const palette = readGraphCanvasPalette()

  ctx.save()
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, canvasWidth, canvasHeight)
  ctx.translate(transform.x, transform.y)
  ctx.scale(transform.k, transform.k)

  const focusId = hoveredId ?? props.selectedNodeId
  const focusNeighbors = focusId ? neighborSet(focusId) : null
  const q = props.searchQuery.trim().toLowerCase()

  for (const l of simLinks) drawEdge(ctx, l, focusId, focusNeighbors, palette)
  for (const n of simNodes) drawNode(ctx, n, focusNeighbors, q, palette)
  ctx.restore()
}

function scheduleDraw() {
  if (rafId !== null) return
  rafId = requestAnimationFrame(() => {
    rafId = null
    draw()
  })
}

function fitToView() {
  if (simNodes.length === 0) {
    transform.x = canvasWidth / 2
    transform.y = canvasHeight / 2
    transform.k = 1
    scheduleDraw()
    return
  }
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  for (const n of simNodes) {
    const x = n.x ?? 0
    const y = n.y ?? 0
    if (x < minX) minX = x
    if (x > maxX) maxX = x
    if (y < minY) minY = y
    if (y > maxY) maxY = y
  }
  const pad = props.compact ? 36 : 72
  const spanX = Math.max(maxX - minX, 80)
  const spanY = Math.max(maxY - minY, 80)
  const scale = Math.min(
    (canvasWidth - pad * 2) / spanX,
    (canvasHeight - pad * 2) / spanY,
    props.compact ? 1.15 : 1.35
  )
  transform.k = Math.max(0.25, scale)
  transform.x = canvasWidth / 2 - ((minX + maxX) / 2) * transform.k
  transform.y = canvasHeight / 2 - ((minY + maxY) / 2) * transform.k
  scheduleDraw()
}

function zoomBy(factor: number) {
  const cx = canvasWidth / 2
  const cy = canvasHeight / 2
  const nextK = Math.max(0.2, Math.min(3.5, transform.k * factor))
  const ratio = nextK / transform.k
  transform.x = cx - (cx - transform.x) * ratio
  transform.y = cy - (cy - transform.y) * ratio
  transform.k = nextK
  scheduleDraw()
}

function rebuildSimulation() {
  simulation?.stop()

  const prevPos = new Map(simNodes.map(n => [n.id, { x: n.x, y: n.y }]))
  const baseRadius = props.compact ? 5.5 : 6.5

  simNodes = [
    ...props.nodes.map((d): SimNode => {
      const degree = d.outgoingCount + d.incomingCount
      const prev = prevPos.get(d.id)
      return {
        id: d.id,
        label: d.title,
        isGhost: false,
        isEntity: false,
        isOrphan: d.isOrphan,
        folderId: d.folderId,
        degree,
        radius: baseRadius + Math.min(Math.sqrt(degree) * 2.4, 10) + (d.id === props.activeNodeId ? 2 : 0),
        doc: d,
        ...(prev ? { x: prev.x, y: prev.y } : {})
      }
    }),
    ...props.ghostNodes.map((g): SimNode => {
      const prev = prevPos.get(g.id)
      return {
        id: g.id,
        label: g.title,
        isGhost: true,
        isEntity: false,
        isOrphan: false,
        folderId: null,
        degree: g.mentionCount,
        radius: baseRadius - 0.5 + Math.min(Math.sqrt(g.mentionCount) * 1.8, 6),
        ghost: g,
        ...(prev ? { x: prev.x, y: prev.y } : {})
      }
    }),
    ...props.entities.map((e): SimNode => {
      const prev = prevPos.get(e.id)
      return {
        id: e.id,
        label: e.canonicalName,
        isGhost: false,
        isEntity: true,
        entityType: e.entityType,
        entityColor: e.color,
        isOrphan: false,
        folderId: null,
        degree: e.mentionCount,
        radius: baseRadius + 0.5 + Math.min(Math.sqrt(e.mentionCount) * 2.0, 8),
        entity: e,
        ...(prev ? { x: prev.x, y: prev.y } : {})
      }
    })
  ]

  const nodeSet = new Set(simNodes.map(n => n.id))
  simLinks = props.edges
    .filter(e => nodeSet.has(e.source) && nodeSet.has(e.target))
    .map(e => ({
      source: e.source,
      target: e.target,
      kind: e.kind,
      isGhost: e.isGhost,
      label: e.label
    }))

  // Optional folder cluster anchors arranged in a ring.
  const folderIds = [...new Set(simNodes.map(n => n.folderId).filter((f): f is string => f !== null))]
  const folderAnchor = new Map<string, { x: number, y: number }>()
  const ringRadius = Math.max(110, folderIds.length * 26)
  folderIds.forEach((fid, idx) => {
    const angle = (idx / Math.max(folderIds.length, 1)) * Math.PI * 2
    folderAnchor.set(fid, { x: Math.cos(angle) * ringRadius, y: Math.sin(angle) * ringRadius })
  })

  simulation = forceSimulation<SimNode>(simNodes)
    .force('link', forceLink<SimNode, SimLink>(simLinks).id(d => d.id).distance(props.compact ? 58 : 88).strength(0.45))
    .force('charge', forceManyBody<SimNode>().strength(props.compact ? -140 : -210))
    .force('center', forceCenter(0, 0))
    .force('collide', forceCollide<SimNode>(d => d.radius + (props.compact ? 10 : 16)))

  if (props.groupByFolder && folderIds.length > 0) {
    simulation
      .force('x', forceX<SimNode>(d => (d.folderId ? (folderAnchor.get(d.folderId)?.x ?? 0) : 0)).strength(0.18))
      .force('y', forceY<SimNode>(d => (d.folderId ? (folderAnchor.get(d.folderId)?.y ?? 0) : 0)).strength(0.18))
  } else {
    simulation
      .force('x', forceX<SimNode>(0).strength(0.04))
      .force('y', forceY<SimNode>(0).strength(0.04))
  }

  // Pre-tick synchronously so initial render is settled rather than exploding from (0, 0).
  for (let i = 0; i < 90; i++) simulation.tick()
  fitToView()

  simulation.on('tick', scheduleDraw)
}

function resizeCanvas() {
  const container = containerRef.value
  const canvas = canvasRef.value
  if (!container || !canvas) return
  const rect = container.getBoundingClientRect()
  if (rect.width <= 0 || rect.height <= 0) return
  canvasWidth = rect.width
  canvasHeight = rect.height
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(canvasWidth * dpr)
  canvas.height = Math.round(canvasHeight * dpr)
  canvas.style.width = `${canvasWidth}px`
  canvas.style.height = `${canvasHeight}px`
  scheduleDraw()
}

function pointerCoords(e: PointerEvent | MouseEvent | WheelEvent) {
  const canvas = canvasRef.value
  if (!canvas) return { x: 0, y: 0 }
  const rect = canvas.getBoundingClientRect()
  return { x: e.clientX - rect.left, y: e.clientY - rect.top }
}

function onPointerDown(e: PointerEvent) {
  const pos = pointerCoords(e)
  pointerDownPos = pos
  lastPanPos = pos
  didDrag = false
  const hit = findNodeAt(pos.x, pos.y)
  if (hit) {
    draggedNode = hit
    const world = screenToWorld(pos.x, pos.y)
    hit.fx = world.x
    hit.fy = world.y
    simulation?.alphaTarget(0.25).restart()
  } else {
    isPanning = true
  }
  ;(e.currentTarget as HTMLElement | null)?.setPointerCapture?.(e.pointerId)
}

function onPointerMove(e: PointerEvent) {
  const pos = pointerCoords(e)
  if (draggedNode) {
    if (Math.hypot(pos.x - pointerDownPos.x, pos.y - pointerDownPos.y) > 4) didDrag = true
    const world = screenToWorld(pos.x, pos.y)
    draggedNode.fx = world.x
    draggedNode.fy = world.y
    scheduleDraw()
    return
  }
  if (isPanning) {
    const dx = pos.x - lastPanPos.x
    const dy = pos.y - lastPanPos.y
    if (Math.hypot(pos.x - pointerDownPos.x, pos.y - pointerDownPos.y) > 4) didDrag = true
    transform.x += dx
    transform.y += dy
    lastPanPos = pos
    scheduleDraw()
    return
  }
  const hit = findNodeAt(pos.x, pos.y)
  const nextHover = hit?.id ?? null
  if (nextHover !== hoveredId) {
    hoveredId = nextHover
    if (canvasRef.value) canvasRef.value.style.cursor = hit ? 'pointer' : 'grab'
    scheduleDraw()
  }
}

function onPointerUp(e: PointerEvent) {
  const pos = pointerCoords(e)
  if (draggedNode) {
    const clicked = draggedNode
    draggedNode.fx = null
    draggedNode.fy = null
    draggedNode = null
    simulation?.alphaTarget(0)
    if (!didDrag) emit('select', clicked)
    return
  }
  if (isPanning) {
    isPanning = false
    if (!didDrag) {
      const hit = findNodeAt(pos.x, pos.y)
      emit('select', hit)
    }
  }
}

function onDoubleClick(e: MouseEvent) {
  const pos = pointerCoords(e)
  const hit = findNodeAt(pos.x, pos.y)
  if (hit) emit('activate', hit)
}

function onWheel(e: WheelEvent) {
  e.preventDefault()
  const pos = pointerCoords(e)
  const factor = e.deltaY < 0 ? 1.12 : 0.89
  const nextK = Math.max(0.2, Math.min(3.5, transform.k * factor))
  const ratio = nextK / transform.k
  transform.x = pos.x - (pos.x - transform.x) * ratio
  transform.y = pos.y - (pos.y - transform.y) * ratio
  transform.k = nextK
  scheduleDraw()
}

let resizeObserver: ResizeObserver | null = null
let themeObserver: MutationObserver | null = null

onMounted(() => {
  resizeCanvas()
  rebuildSimulation()
  if (containerRef.value) {
    resizeObserver = new ResizeObserver(() => resizeCanvas())
    resizeObserver.observe(containerRef.value)
  }
  const canvas = canvasRef.value
  if (canvas) {
    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerup', onPointerUp)
    canvas.addEventListener('pointercancel', onPointerUp)
    canvas.addEventListener('dblclick', onDoubleClick)
    canvas.addEventListener('wheel', onWheel, { passive: false })
  }
  themeObserver = new MutationObserver(() => scheduleDraw())
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
})

onBeforeUnmount(() => {
  simulation?.stop()
  if (rafId !== null) cancelAnimationFrame(rafId)
  const canvas = canvasRef.value
  if (canvas) {
    canvas.removeEventListener('pointerdown', onPointerDown)
    canvas.removeEventListener('pointermove', onPointerMove)
    canvas.removeEventListener('pointerup', onPointerUp)
    canvas.removeEventListener('pointercancel', onPointerUp)
    canvas.removeEventListener('dblclick', onDoubleClick)
    canvas.removeEventListener('wheel', onWheel)
  }
  resizeObserver?.disconnect()
  themeObserver?.disconnect()
})

watch(
  () => [props.nodes, props.ghostNodes, props.entities, props.edges, props.groupByFolder, props.activeNodeId] as const,
  () => rebuildSimulation()
)

watch(
  () => [props.selectedNodeId, props.searchQuery] as const,
  () => scheduleDraw()
)

defineExpose({ fitToView, zoomBy })
</script>

<template>
  <div
    ref="containerRef"
    class="relative w-full h-full overflow-hidden select-none bg-muted/40"
    data-testid="graph-canvas-container"
  >
    <canvas
      ref="canvasRef"
      class="block w-full h-full touch-none focus:outline-none"
      data-testid="graph-canvas"
    />
  </div>
</template>
