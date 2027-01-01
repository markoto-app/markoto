---
title: Link documents and explore the graph
description: Connect workspace documents with [[wikilinks]], navigate backlinks in the local graph, spot unresolved links, and explore the workspace graph view.
category: workspaces
order: 7
updated: '2027-01-01'
---

# Link documents and explore the graph

Documents inside a workspace can link to each other with `[[wikilinks]]`, internal document URLs (`/d/<id>`), and project-context links. markoto indexes those connections automatically and shows them in two places: a **Local graph** sidebar while you write and a full **Graph** tab for the whole workspace.

::flow{id="workspace-graph-and-wikilinks" mode="slides"}
::

## Linking with `[[wikilinks]]`

Type `[[` anywhere in a workspace document to open autocomplete across the workspace's titles. Pick a document to insert `[[Document title]]`, or add a custom display label with `[[Document title|short label]]`.

- **Follow a link in the editor:** hover over a `[[wikilink]]` to open its card, or press **Cmd+Click** (Ctrl+Click on Windows and Linux) to jump straight to the target document.
- **Unresolved links (missing pages):** linking to a title that does not exist yet creates an unresolved node. Click **Create page** on the hover card, in the Local graph sidebar, or in the Workspace graph inspector to create the document and resolve every link pointing to it.
- **Clean print and PDF output:** in the paged preview and exported PDF, `[[wikilinks]]` render as plain text (the target title or custom label) with no brackets or link chrome. If you want them styled in a document, target `.paged-doc .markoto-wikilink` in [custom CSS](/docs/themes/custom-css).

Reserved block directives (`[[toc]]`, `[[bibliography]]`, `[[lof]]`, `[[lot]]`) keep their special meaning and are not treated as document links.

## Local graph (in the editor)

Open the **Local graph** tab in the editor's right sidebar (network icon) on any workspace document to see its immediate neighborhood:

- Switch between **1 hop** (direct connections) and **2 hops** (connections of connections).
- Browse **Outgoing**, **Backlinks**, **Project context**, and **Unresolved** links in one place.
- Create pages for unresolved mentions without leaving the sidebar, or jump to the full **Workspace graph**.

## Workspace graph

Open any workspace and switch to the **Graph** tab (`/w/<id>?tab=graph`):

- **Switchable lenses:** toggle between **Knowledge map** (documents + extracted entities), **Documents** (explicit links and project context), **Entities** (organizations, people, projects, technologies, concepts, and locations connected by typed relations), and **Gaps** (missing pages, unmaterialized entities, orphan documents, and disconnected clusters).
- **Automatic entity extraction & alias merging:** click **Extract entities** (or let background indexing run after edits settle) to extract salient entities and automatically resolve aliases such as `BESI` and `BE Semiconductor Industries` or `LatentSpace` and `LatentSpace Labs` into one canonical node. Click any entity to recategorize it, split an alias back out, merge two entities, or create its canonical page.
- **One-click Create & AI-draft:** on any unresolved `[[wikilink]]`, entity without a page, or gap item, click **Create & AI-draft** to create the document inside the workspace, bind the entity, reconcile ghost links, and draft a grounded summary from existing workspace mentions.
- **Cross-workspace graph (Pro, Team, Business, and self-hosted):** open **All workspaces** (`/graph`) to federate graphs across every workspace you belong to and surface shared entities bridging workspaces, computed live at query time with zero cross-tenant writes.
- **Filter and focus:** search by title, filter to a single folder (and its subfolders), toggle orphans, unresolved links, and project-context links, or group nodes by folder.
- **Inspect nodes:** click any document node to see its folder, word count, outgoing links, and backlinks; double-click to open it. Click an unresolved dashed node to see every document referencing it and create the missing page in one click.
- **List view:** switch to **List** for a keyboard-friendly overview of connected documents, orphans, and unresolved links.

## Access via AI & MCP

Both the in-editor AI assistant (on workspace documents) and external agents connected through the [MCP server](/docs/ai/mcp) can read the graph with `get_workspace_graph`, `get_document_neighborhood`, `search_entities`, `get_entity_dossier`, `find_graph_gaps`, and `get_cross_workspace_graph` (`documents:read`), and create or curate pages and entities with `create_entity_page`, `upsert_entity`, and `merge_entities` (`documents:write`).

## What's next

- [Organize documents in folders](/docs/workspaces/organize-documents): combine folders with links.
- [Markdown syntax](/docs/writing/markdown-reference): full syntax reference including `[[wikilinks]]`.
- [Custom CSS](/docs/themes/custom-css): style `.paged-doc .markoto-wikilink` in your preview and PDF.
