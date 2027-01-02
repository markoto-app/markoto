import { test, expect, useOwnMistralKey } from './fixture'
import { apiCreateDoc, apiCreateWorkspace } from '../fixtures/explorer'
import { demoDocument as demo } from './content/demoDocument'

// Product tour + demo video scene: the Workspace Knowledge Graph.
// Storyboard:
//   1. Start in the editor on "Q3 board report" with 4 clean [[wikilinks]].
//   2. Open the Local graph sidebar showing a clear 5-node neighborhood.
//   3. Click "Workspace graph" to open a sprawling, sparsely-connected 26-document
//      constellation (every node connected, zero hairball), zoomed in on a small
//      cluster, then slowly zoom out to reveal the full workspace graph.
test('Tour: workspace knowledge graph', async ({ page, editor, tour }) => {
  test.setTimeout(300_000)
  await editor.page.loginAsTestUser(demo.author)
  await useOwnMistralKey(page)
  await page.goto('/')

  const workspaceId = await apiCreateWorkspace(page, 'Quaybridge finance')

  // 26 documents arranged in 5 organic clusters with sparse 1-3 link bridges:
  // every node is reachable (0 orphans), while keeping the local graph of
  // "Q3 board report" to a crisp 5-6 node neighborhood and the global graph
  // airy and legible instead of a dense mesh.
  const docs = [
    // Hub (5 direct links -> 5-6 nodes in Local graph)
    {
      title: 'Q3 board report',
      content: [
        '# Q3 board report',
        '',
        'Revenue grew 18% led by [[Harbour Freight]] and tracked in [[Board Minutes]].',
        'Operations lead [[Maren Lindholm]] aligned the [[ESG Roadmap]] ahead of [[Q4 guidance]].'
      ].join('\n')
    },
    // Cluster 1: Operations (off Harbour Freight)
    { title: 'Harbour Freight', content: '# Harbour Freight\n\nFlagship unit operating [[North Sea Terminal]], [[Rotterdam Hub]], and [[Container Fleet]].\n' },
    { title: 'North Sea Terminal', content: '# North Sea Terminal\n\nDeep-water berth expansion under [[Port Automation]] and [[Shore Power]].\n' },
    { title: 'Rotterdam Hub', content: '# Rotterdam Hub\n\nTransshipment hub connected to [[Antwerp Depot]] and [[Baltic Shipping]].\n' },
    { title: 'Antwerp Depot', content: '# Antwerp Depot\n\nInland rail gateway with [[Customs Clearance]] modernization.\n' },
    { title: 'Container Fleet', content: '# Container Fleet\n\n24 vessels scheduled for [[Vessel Maintenance]] and [[Biofuel Trial]].\n' },
    { title: 'Port Automation', content: '# Port Automation\n\nAutonomous gantry cranes and [[Crane Telemetry]] rollout.\n' },
    { title: 'Baltic Shipping', content: '# Baltic Shipping\n\nShort-sea feeder network across [[Nordic Corridors]].\n' },
    { title: 'Vessel Maintenance', content: '# Vessel Maintenance\n\nDry-dock schedule coordinated with [[Supplier Risk]].\n' },
    { title: 'Customs Clearance', content: '# Customs Clearance\n\nAutomated EU customs filing.\n' },
    { title: 'Crane Telemetry', content: '# Crane Telemetry\n\nPredictive sensor alerts for terminal cranes.\n' },
    { title: 'Nordic Corridors', content: '# Nordic Corridors\n\nGothenburg and Oslo feeder routes.\n' },
    // Cluster 2: Finance & Treasury (off Board Minutes)
    { title: 'Board Minutes', content: '# Board Minutes\n\nReviewed with CFO [[Sanne Kuipers]] and [[Audit Committee]].\n' },
    { title: 'Sanne Kuipers', content: '# Sanne Kuipers\n\nOversees [[Fuel Hedging]], [[FX Exposure]], and [[2027 CapEx Plan]].\n' },
    { title: 'Fuel Hedging', content: '# Fuel Hedging\n\nQuarterly bunker swap book for [[Baltic Shipping]].\n' },
    { title: 'FX Exposure', content: '# FX Exposure\n\nEUR/CHF/USD hedging policy.\n' },
    { title: '2027 CapEx Plan', content: '# 2027 CapEx Plan\n\nCapital budget financed via [[Debt Refinancing]].\n' },
    { title: 'Debt Refinancing', content: '# Debt Refinancing\n\nGreen bond syndicate term sheet.\n' },
    { title: 'Audit Committee', content: '# Audit Committee\n\nAnnual statutory review and [[Supplier Risk]] sign-off.\n' },
    { title: 'Supplier Risk', content: '# Supplier Risk\n\nTier-1 vendor resilience scoring.\n' },
    // Cluster 3: Sustainability (off ESG Roadmap)
    { title: 'ESG Roadmap', content: '# ESG Roadmap\n\nCovers [[Shore Power]], [[Carbon Accounting]], and [[Biofuel Trial]].\n' },
    { title: 'Shore Power', content: '# Shore Power\n\nGrid-tied berth electrification.\n' },
    { title: 'Carbon Accounting', content: '# Carbon Accounting\n\nScope 1-3 ledger for [[EU ETS Compliance]].\n' },
    { title: 'EU ETS Compliance', content: '# EU ETS Compliance\n\nMaritime emissions allowance tracking.\n' },
    { title: 'Biofuel Trial', content: '# Biofuel Trial\n\nMethanol and HVO blend sea trials.\n' },
    // Cluster 4: People & Strategy (off Maren Lindholm)
    { title: 'Maren Lindholm', content: '# Maren Lindholm\n\nVP Operations leading [[Hiring Plan]] and [[Safety Standards]].\n' },
    { title: 'Hiring Plan', content: '# Hiring Plan\n\nTerminal engineering headcount.\n' },
    { title: 'Safety Standards', content: '# Safety Standards\n\nZero-incident protocol across terminals.\n' }
  ]

  let reportDocId = ''
  for (const d of docs) {
    const id = await apiCreateDoc(page, { workspaceId, title: d.title, content: d.content })
    if (d.title === 'Q3 board report') reportDocId = id
  }

  // 1. Open Q3 board report in the editor.
  await page.goto(`/d/${reportDocId}`)
  await editor.page.waitForReady()
  await expect(page.locator('.cm-content')).toContainText('Harbour Freight', { timeout: 20_000 })
  await page.waitForTimeout(700)

  const clip = await tour.clip('graph')
  await clip.frame(10)

  // 2. Open the Local graph sidebar (clean 5-node neighborhood).
  await clip.click(page.getByTestId('sidebar-tab-graph'), {
    after: async () => {
      await expect(page.getByTestId('local-graph-panel')).toBeVisible()
      await expect(page.getByTestId('local-graph-outgoing')).toContainText('Harbour Freight')
    }
  })
  await page.waitForTimeout(900)
  await clip.frame(18)

  // 3. Click "Workspace graph" to open the full 28-document constellation.
  await clip.click(page.getByTestId('open-workspace-graph-link'), {
    after: async () => {
      const graphView = page.getByTestId('workspace-graph-view')
      await expect(graphView).toBeVisible({ timeout: 20_000 })
      await expect(graphView.getByTestId('graph-canvas')).toBeVisible()
      await expect(graphView.getByTestId('graph-stats')).toContainText('28 documents', { timeout: 15_000 })
    }
  })

  // Wait for d3-force to settle cleanly before zooming in.
  await page.waitForTimeout(2400)
  await clip.cursor(false)

  // Zoom in first so the viewer sees a small, legible cluster up close,
  // then slowly zoom out step-by-step to reveal the full sprawling graph.
  const zoomInBtn = page.getByRole('button', { name: 'Zoom in' })
  const zoomOutBtn = page.getByRole('button', { name: 'Zoom out' })
  const fitViewBtn = page.getByRole('button', { name: 'Fit to view' })

  for (let i = 0; i < 4; i++) {
    await zoomInBtn.click()
    await page.waitForTimeout(60)
  }
  await clip.frame(12)

  // Slow cinematic zoom-out: 6 gradual steps + fit to view.
  for (let i = 0; i < 6; i++) {
    await zoomOutBtn.click()
    await page.waitForTimeout(180)
    await clip.frame(5)
  }
  await fitViewBtn.click()
  await page.waitForTimeout(250)
  await clip.frame(24)

  await clip.done({
    description: 'From [[wikilinks]] in the editor to a clean 5-node Local graph and a slow zoom-out across a 28-document workspace constellation.',
    focus: { x: 240, y: 260, w: 960, h: 580 },
    endHold: 1.5
  })
})
