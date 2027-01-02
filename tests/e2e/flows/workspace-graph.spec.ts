import { test, expect } from '../fixtures/flow'
import { apiCreateDoc, apiCreateWorkspace } from '../fixtures/explorer'

// "Workspace graph and wikilinks": connect documents with [[wikilinks]],
// explore the Local graph sidebar, open the Workspace Graph tab, inspect
// knowledge gaps, and materialize an unresolved page.
test('Workspace graph and wikilinks', async ({ page, flow, editor }) => {
  test.setTimeout(120_000)

  await editor.page.loginAsTestUser('Elena Vance')
  await page.goto('/')
  const workspaceId = await apiCreateWorkspace(page, 'Product knowledge')

  const docAId = await apiCreateDoc(page, {
    workspaceId,
    title: 'Launch plan',
    content: '# Launch plan\n\nSee [[Architecture]] and [[Missing spec|the missing spec]] before release.\n'
  })
  await apiCreateDoc(page, {
    workspaceId,
    title: 'Architecture',
    content: '# Architecture\n\nCore services and data flow.\n'
  })
  await apiCreateDoc(page, {
    workspaceId,
    title: 'Scratchpad',
    content: '# Scratchpad\n\nUnlinked notes.\n'
  })

  await flow.heading('Explore the local graph while writing', 3)
  await flow.narrate('Documents in a workspace link to each other with [[wikilinks]]. Unresolved titles appear as missing pages you can create in one click.')

  // 1. Open Launch plan and verify Local graph sidebar.
  await page.goto(`/d/${docAId}`)
  await expect(page.locator('.cm-content')).toBeVisible({ timeout: 20_000 })

  if (!editor.isMobile) {
    await flow.click(
      'Open the Local graph tab in the right sidebar',
      page.getByTestId('sidebar-tab-graph'),
      { result: 'The local neighborhood shows outgoing links and unresolved targets.' }
    )
    const localPanel = page.getByTestId('local-graph-panel')
    await expect(localPanel).toBeVisible()
    await expect(page.getByTestId('local-graph-outgoing')).toContainText('Architecture')
    await expect(page.getByTestId('local-graph-unresolved')).toContainText('Missing spec')
    await expect(localPanel.getByTestId('graph-canvas')).toBeVisible()
    await flow.shot('Outgoing links, backlinks, and missing pages live beside your editor', {
      highlights: [{ label: 'Local graph', selector: '[data-testid="local-graph-panel"]' }]
    })
  }

  await flow.heading('Explore the full workspace graph', 3)
  await flow.narrate('Switch to the workspace Graph tab to see every document, entity, and unresolved link across the workspace.')

  // 2. Open the Workspace Graph tab directly via ?tab=graph.
  await page.goto(`/w/${workspaceId}?tab=graph`)
  const graphView = page.getByTestId('workspace-graph-view')
  await expect(graphView).toBeVisible({ timeout: 20_000 })
  await expect(graphView.getByTestId('graph-canvas')).toBeVisible()

  const stats = graphView.getByTestId('graph-stats')
  await expect(stats).toContainText('3 documents')
  await expect(stats).toContainText('1 link')
  await expect(stats).toContainText('1 orphan')
  await expect(stats).toContainText('1 unresolved')
  await flow.shot('The workspace Knowledge map shows connected documents, orphans, and unresolved links', {
    hero: true,
    highlights: [{ label: 'Graph summary', selector: '[data-testid="graph-stats"]' }]
  })

  // 3. Open the Gaps lens to review missing pages and orphan documents.
  await flow.click(
    'Switch to the Gaps lens to spot missing pages and isolated notes',
    graphView.getByTestId('graph-lens-gaps'),
    { result: 'The Gaps panel lists unresolved wikilinks and orphan documents.' }
  )
  await expect(graphView.getByTestId('graph-gaps-panel')).toBeVisible({ timeout: 10_000 })
  await flow.shot('Review knowledge gaps and create missing pages in one click', {
    highlights: [{ label: 'Knowledge gaps', selector: '[data-testid="graph-gaps-panel"]' }]
  })

  await flow.heading('Create a missing page', 3)

  // 4. Switch to List view and materialize the unresolved "Missing spec" page.
  await flow.click(
    'Switch to List view for a structured overview of documents and missing pages',
    graphView.getByTestId('graph-mode-list'),
    { result: 'List view groups connected documents and unresolved targets.' }
  )
  await expect(graphView.getByTestId('graph-list-view')).toBeVisible()
  const createBtn = graphView.getByTestId('list-create-ghost-missing spec')
  await expect(createBtn).toBeVisible()
  await flow.click(
    'Create the missing page for [[Missing spec]]',
    createBtn,
    { result: 'The new document opens in the editor and resolves every incoming wikilink.' }
  )

  // Navigates to the newly created document.
  await page.waitForURL(/\/d\/[^/]+$/, { timeout: 15_000 })

  // 5. Return to Workspace Graph and verify the ghost link resolved cleanly.
  await page.goto(`/w/${workspaceId}?tab=graph`)
  await expect(graphView).toBeVisible({ timeout: 20_000 })
  await expect(graphView.getByTestId('graph-stats')).toContainText('4 documents')
  await expect(graphView.getByTestId('graph-stats')).toContainText('2 links')
  await expect(graphView.getByTestId('graph-stats')).not.toContainText('unresolved')
  await flow.shot('All four documents are now connected with zero unresolved links')

  flow.next({
    slug: 'organize-documents',
    why: 'Combine folders with wikilinks to structure larger workspaces.'
  })
})
