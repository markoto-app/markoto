import { test, expect, useOwnMistralKey } from './fixture'
import { apiCreateDoc, apiCreateWorkspace } from '../fixtures/explorer'
import { demoDocument as demo } from './content/demoDocument'

// Product tour + demo video scene: the Workspace Knowledge Graph.
// Storyboard:
//   1. Start in the editor on "Q3 board report" with highlighted [[wikilinks]].
//   2. Click the Local graph tab in the right sidebar to reveal the document neighborhood.
//   3. Click "Workspace graph" to reveal a richly connected 14-document workspace constellation.
test('Tour: workspace knowledge graph', async ({ page, editor, tour }) => {
  test.setTimeout(240_000)
  await editor.page.loginAsTestUser(demo.author)
  await useOwnMistralKey(page)
  await page.goto('/')

  const workspaceId = await apiCreateWorkspace(page, 'Quaybridge finance')

  const docs = [
    {
      title: 'Q3 board report',
      content: [
        '# Q3 board report',
        '',
        '[[Harbour Freight]] revenue grew 18% led by [[North Sea Terminal]] and [[Rotterdam Hub]] throughput.',
        'Operations lead [[Maren Lindholm]] reviewed [[Port Automation]] milestones with [[Sanne Kuipers]] ahead of [[Q4 guidance]].',
        '',
        '## Key risks & initiatives',
        '',
        '- [[Fuel Hedging]] offset bunker volatility across [[Baltic Shipping]] routes.',
        '- [[ESG Roadmap]] targets shore power at [[Antwerp Depot]] and [[Container Fleet]] retrofits.',
        '- See [[Board Minutes]] and [[Supplier Risk]] for committee sign-off and [[2027 CapEx Plan]].'
      ].join('\n')
    },
    {
      title: 'Harbour Freight',
      content: '# Harbour Freight\n\nFlagship logistics unit operating [[North Sea Terminal]], [[Rotterdam Hub]], and [[Antwerp Depot]]. Led by [[Maren Lindholm]]. Core fleet in [[Container Fleet]] and [[Baltic Shipping]]. Tracked in [[Q3 board report]] and [[Q4 guidance]].\n'
    },
    {
      title: 'North Sea Terminal',
      content: '# North Sea Terminal\n\nDeep-water berth expansion under [[Port Automation]] and [[ESG Roadmap]]. Operated by [[Harbour Freight]], connected to [[Rotterdam Hub]] and [[Container Fleet]].\n'
    },
    {
      title: 'Rotterdam Hub',
      content: '# Rotterdam Hub\n\nPrimary transshipment hub for [[Harbour Freight]] and [[Baltic Shipping]]. Shares cranes and telemetry with [[Antwerp Depot]] and [[Port Automation]].\n'
    },
    {
      title: 'Antwerp Depot',
      content: '# Antwerp Depot\n\nInland rail gateway for [[Harbour Freight]] and [[Rotterdam Hub]]. Electrification covered in [[ESG Roadmap]] and [[2027 CapEx Plan]].\n'
    },
    {
      title: 'Maren Lindholm',
      content: '# Maren Lindholm\n\nVP Operations overseeing [[Harbour Freight]], [[North Sea Terminal]], and [[Port Automation]]. Collaborates with [[Sanne Kuipers]] on [[Q3 board report]] and [[Board Minutes]].\n'
    },
    {
      title: 'Sanne Kuipers',
      content: '# Sanne Kuipers\n\nHead of Treasury managing [[Fuel Hedging]], [[Supplier Risk]], and [[Q4 guidance]] alongside [[Maren Lindholm]].\n'
    },
    {
      title: 'Baltic Shipping',
      content: '# Baltic Shipping\n\nShort-sea feeder network linking [[Rotterdam Hub]] and [[North Sea Terminal]]. Fuel exposure hedged under [[Fuel Hedging]]; vessel upgrades in [[Container Fleet]].\n'
    },
    {
      title: 'Container Fleet',
      content: '# Container Fleet\n\n24 vessels serving [[Harbour Freight]] and [[Baltic Shipping]]. Hybrid retrofit schedule tracked in [[ESG Roadmap]] and [[2027 CapEx Plan]].\n'
    },
    {
      title: 'Port Automation',
      content: '# Port Automation\n\nAutonomous gantry cranes deployed at [[North Sea Terminal]] and [[Rotterdam Hub]]. Managed by [[Maren Lindholm]] with [[Supplier Risk]] audits.\n'
    },
    {
      title: 'Fuel Hedging',
      content: '# Fuel Hedging\n\nQuarterly swap book run by [[Sanne Kuipers]] for [[Baltic Shipping]] and [[Container Fleet]]. Reported in [[Q3 board report]].\n'
    },
    {
      title: 'ESG Roadmap',
      content: '# ESG Roadmap\n\nDecarbonization milestones across [[North Sea Terminal]], [[Antwerp Depot]], and [[Container Fleet]]. Reviewed in [[Board Minutes]].\n'
    },
    {
      title: 'Board Minutes',
      content: '# Board Minutes\n\nApproval of [[Q3 board report]], [[ESG Roadmap]], and [[Q4 guidance]]. Action items assigned to [[Maren Lindholm]] and [[Sanne Kuipers]].\n'
    },
    {
      title: 'Supplier Risk',
      content: '# Supplier Risk\n\nVendor resilience review for [[Port Automation]], [[Container Fleet]], and [[Antwerp Depot]] prepared by [[Sanne Kuipers]].\n'
    }
  ]

  let reportDocId = ''
  for (const d of docs) {
    const id = await apiCreateDoc(page, { workspaceId, title: d.title, content: d.content })
    if (d.title === 'Q3 board report') reportDocId = id
  }

  // Extract entities so the Knowledge map also displays colored entity nodes & relations.
  await page.request.post(`/api/workspaces/${workspaceId}/graph/extract`, {
    data: { force: true }
  }).catch(() => {})

  // 1. Open Q3 board report in the editor.
  await page.goto(`/d/${reportDocId}`)
  await editor.page.waitForReady()
  await expect(page.locator('.cm-content')).toContainText('Harbour Freight', { timeout: 20_000 })
  await page.waitForTimeout(800)

  const clip = await tour.clip('graph')
  await clip.frame(14)

  // 2. Open the Local graph sidebar on the right.
  await clip.click(page.getByTestId('sidebar-tab-graph'), {
    after: async () => {
      await expect(page.getByTestId('local-graph-panel')).toBeVisible()
      await expect(page.getByTestId('local-graph-outgoing')).toContainText('Harbour Freight')
    }
  })
  await page.waitForTimeout(900)
  await clip.frame(20)

  // 3. Click "Workspace graph" to open the full connected constellation.
  await clip.click(page.getByTestId('open-workspace-graph-link'), {
    after: async () => {
      const graphView = page.getByTestId('workspace-graph-view')
      await expect(graphView).toBeVisible({ timeout: 20_000 })
      await expect(graphView.getByTestId('graph-canvas')).toBeVisible()
      await expect(graphView.getByTestId('graph-stats')).toContainText('14 documents', { timeout: 15_000 })
    }
  })

  // Let the d3-force simulation settle into a lush, balanced constellation.
  await page.waitForTimeout(2200)
  await clip.cursor(false)
  await clip.frame(30)

  await clip.done({
    description: 'From [[wikilinks]] in the editor to the Local graph sidebar and the full interconnected workspace knowledge graph.',
    focus: { x: 240, y: 260, w: 960, h: 580 },
    endHold: 1.5
  })
})
