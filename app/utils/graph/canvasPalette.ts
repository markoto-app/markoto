import type { GraphEntityType } from '~~/shared/types/graph'

export interface GraphCanvasPalette {
  nodeFill: string
  nodeActiveFill: string
  nodeOrphanFill: string
  nodeStroke: string
  ghostStroke: string
  ghostFill: string
  edgeLink: string
  edgeContext: string
  edgeGhost: string
  edgeHighlight: string
  labelText: string
  labelMuted: string
  selectedRing: string
}

const ENTITY_LIGHT_COLORS: Record<GraphEntityType, string> = {
  organization: '#4b5c74',
  person: '#4c6b5d',
  project: '#7c6244',
  technology: '#4a6872',
  concept: '#675674',
  location: '#7a5458'
}

const ENTITY_DARK_COLORS: Record<GraphEntityType, string> = {
  organization: '#8da3c2',
  person: '#8ab4a0',
  project: '#c5a57e',
  technology: '#88aebc',
  concept: '#b09cc0',
  location: '#c29297'
}

function isCanvasDarkMode(): boolean {
  return import.meta.client && document.documentElement.classList.contains('dark')
}

export function entityCanvasColor(entityType: GraphEntityType | undefined, customColor?: string | null): string {
  if (customColor) return customColor
  const map = isCanvasDarkMode() ? ENTITY_DARK_COLORS : ENTITY_LIGHT_COLORS
  return map[entityType ?? 'concept']
}

export function readGraphCanvasPalette(): GraphCanvasPalette {
  if (isCanvasDarkMode()) {
    return {
      nodeFill: '#d4d0c8',
      nodeActiveFill: '#f5f2eb',
      nodeOrphanFill: '#6e6a63',
      nodeStroke: '#1c1b19',
      ghostStroke: '#8a857c',
      ghostFill: '#1f1e1c',
      edgeLink: 'rgba(212, 208, 200, 0.36)',
      edgeContext: 'rgba(212, 208, 200, 0.55)',
      edgeGhost: 'rgba(138, 133, 124, 0.32)',
      edgeHighlight: 'rgba(245, 242, 235, 0.85)',
      labelText: '#e8e4dc',
      labelMuted: 'rgba(232, 228, 220, 0.55)',
      selectedRing: '#f5f2eb'
    }
  }
  return {
    nodeFill: '#3b3936',
    nodeActiveFill: '#181715',
    nodeOrphanFill: '#9a958c',
    nodeStroke: '#faf8f5',
    ghostStroke: '#78736a',
    ghostFill: '#faf8f5',
    edgeLink: 'rgba(59, 57, 54, 0.28)',
    edgeContext: 'rgba(59, 57, 54, 0.52)',
    edgeGhost: 'rgba(120, 115, 106, 0.28)',
    edgeHighlight: 'rgba(24, 23, 21, 0.82)',
    labelText: '#1c1b19',
    labelMuted: 'rgba(28, 27, 25, 0.52)',
    selectedRing: '#181715'
  }
}
