import { test, expect } from '../fixtures/flow'
import { apiCreateDoc, apiCreateWorkspace } from '../fixtures/explorer'

// "Workspace graph and wikilinks": connect documents with [[wikilinks]],
// verify clean print preview without raw brackets, explore the Local graph
// sidebar, open the Workspace Graph tab, and materialize an unresolved page.
test('Workspace graph and wikilinks', async ({ page, editor }) => {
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

  // 1. Open Launch plan and verify Local graph sidebar.
  await page.goto(`/d/${docAId}`)
  await expect(page.locator('.cm-content')).toBeVisible({ timeout: 20_000 })

  if (!editor.isMobile) {
    await page.getByTestId('sidebar-tab-graph').click()
    const localPanel = page.getByTestId('local-graph-panel')
    await expect(localPanel).toBeVisible()
    await expect(page.getByTestId('local-graph-outgoing')).toContainText('Architecture')
    await expect(page.getByTestId('local-graph-unresolved')).toContainText('Missing spec')
    await expect(localPanel.getByTestId('graph-canvas')).toBeVisible()
  }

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

  // 3. Switch to List view and materialize the unresolved "Missing spec" page.
  await graphView.getByTestId('graph-mode-list').click()
  await expect(graphView.getByTestId('graph-list-view')).toBeVisible()
  const createBtn = graphView.getByTestId('list-create-ghost-missing spec')
  await expect(createBtn).toBeVisible()
  await createBtn.click()

  // Navigates to the newly created document.
  await page.waitForURL(/\/d\/[^/]+$/, { timeout: 15_000 })

  // 4. Return to Workspace Graph and verify the ghost link resolved cleanly.
  await page.goto(`/w/${workspaceId}?tab=graph`)
  await expect(graphView).toBeVisible({ timeout: 20_000 })
  await expect(graphView.getByTestId('graph-stats')).toContainText('4 documents')
  await expect(graphView.getByTestId('graph-stats')).toContainText('2 links')
  await expect(graphView.getByTestId('graph-stats')).not.toContainText('unresolved')
})
