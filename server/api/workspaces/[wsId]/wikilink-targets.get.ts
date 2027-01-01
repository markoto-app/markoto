import { listWikilinkTargets } from '../../../repos/graph'

// Lightweight title list for `[[` wikilink autocomplete in the editor.
export default defineApiHandler({
  access: allow.workspace('member'),
  handler: async ({ workspaceAccess }) => {
    return { targets: await listWikilinkTargets(workspaceAccess) }
  }
})
