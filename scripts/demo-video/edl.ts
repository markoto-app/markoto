// Edit decision list of the demo video (README.md in this folder).
//
// The cut follows the music: every segment starts on the measured beat grid
// of Andrii Poradovskyi's track (Pixabay 511963): 114 BPM in 4/4, first
// downbeat 0.8162 s in, pictures placed 60 ms ahead of the sound so every cut
// lands cleanly on the beat (same grid verified on unbubble-welcome-film).
//
// Every chapter card lasts at least 1.5 bars (3.16 s) and every terminal card
// lasts 2.5 bars (5.26 s) so viewers can read the copy comfortably without
// rushing, while clips run at ~1.0x-1.5x natural speed.
//
// Card titles mark the italic (display emphasis) words with *asterisks*.

/** Visible chapter count on the cards ("02 / 12"). */
export const CHAPTER_COUNT = 12

// Measured beat grid of the soundtrack (114 BPM, 4/4, first "one" at 0.8162 s).
// Pictures lead the audio by 60 ms because a visual change only appears on the
// next frame (up to 33 ms at 30 fps) and the eye reads an early cut as on-beat.
const BPM = 114
const BEAT = 60 / BPM
const BAR = 4 * BEAT
const FIRST_DOWNBEAT = 0.8162
const VISUAL_LEAD = 0.06

/** Seconds into the film for 1-based `bar` and `beat` (beat 1 = downbeat). */
function at(bar: number, beat = 1): number {
  return Math.max(0, +(FIRST_DOWNBEAT - VISUAL_LEAD + (bar - 1) * BAR + (beat - 1) * BEAT).toFixed(3))
}

export type ClipTime = number | 'end'

export interface TerminalLine {
  /** `cmd` lines are typed after a `$` prompt; the others appear whole. */
  kind: 'cmd' | 'cont' | 'out' | 'ok' | 'comment'
  text: string
}

export type Card
  = | { type: 'chapter', n: number, label: string, title: string, sub: string }
    | { type: 'terminal', n: number, label: string, title: string, sub: string, lines: TerminalLine[] }
    | { type: 'hood', title: string, items: string[] }
    | { type: 'pdf', caption: string, scene: string }
    | { type: 'claim', title: string, sub: string }
    | { type: 'end', title: string, sub: string, footer: string }

export type Segment
  = | { at: number, kind: 'card', card: Card }
    | { at: number, kind: 'clip', scene: string, parts: Array<[number, ClipTime]> }

/** Where the clone in the self-hosting card comes from. */
export const REPO_URL = 'https://github.com/markoto-app/markoto'

/**
 * The cut. `mcpToolCount` is read from server/mcp/tools/ at build time,
 * so the MCP card never states a stale number.
 */
export function editDecisionList(mcpToolCount: number): Segment[] {
  return [
    { at: 0, kind: 'card', card: { type: 'chapter', n: 1, label: 'Editor', title: 'Write Markdown, get *pages.*', sub: 'A4 or Letter, as you type.' } },
    { at: at(2, 3), kind: 'clip', scene: 'write', parts: [[0, 'end']] },

    { at: at(5, 3), kind: 'card', card: { type: 'chapter', n: 2, label: 'Layout', title: 'Headers, footers, page numbers.', sub: 'Charts, diagrams, math and footnotes too.' } },
    { at: at(7, 1), kind: 'clip', scene: 'rich', parts: [[1.0, 'end']] },

    { at: at(10, 1), kind: 'card', card: { type: 'chapter', n: 3, label: 'Themes', title: 'Change the look, not the Markdown.', sub: 'Templates and themes, your fonts, a cover.' } },
    // The template picker (business tab), then the new document in its design.
    { at: at(11, 3), kind: 'clip', scene: 'templates', parts: [[4.6, 7.0], [8.6, 11.6]] },
    // The new accent colour reaching the chart, then the cover.
    { at: at(13, 3), kind: 'clip', scene: 'themes', parts: [[6.0, 8.6], [16.0, 'end']] },

    { at: at(15, 3), kind: 'card', card: { type: 'chapter', n: 4, label: 'AI', title: 'An assistant that *writes with you.*', sub: 'It suggests edits; you accept in one click.' } },
    // Suggesting toggle + prompt, then the AI suggestion arriving, inline click in editor, and Accept (played near 1.0x so every beat is clear).
    { at: at(17, 1), kind: 'clip', scene: 'ai', parts: [[0, 3.0], [-7.5, 'end']] },

    { at: at(21, 1), kind: 'card', card: { type: 'chapter', n: 5, label: 'Knowledge', title: 'Answers from your own files.', sub: 'PDF, Word or Excel files.' } },
    // Upload, processed, the question, the search, the answer.
    { at: at(22, 3), kind: 'clip', scene: 'knowledge', parts: [[1.4, 3.4], [6.6, 7.8], [9.4, 11.4], [13.8, 14.3], [15.9, 17.0]] },

    { at: at(25, 1), kind: 'card', card: { type: 'chapter', n: 6, label: 'Knowledge graph', title: 'Every note, *connected.*', sub: 'Wikilinks, entities and missing pages.' } },
    { at: at(26, 3), kind: 'clip', scene: 'graph', parts: [[0, 'end']] },

    { at: at(30, 3), kind: 'card', card: { type: 'chapter', n: 7, label: 'Collaboration', title: 'Write together, live.', sub: 'Cursors, comments, @mentions.' } },
    { at: at(32, 1), kind: 'clip', scene: 'collab', parts: [[0, 'end']] },

    { at: at(34, 3), kind: 'card', card: { type: 'chapter', n: 8, label: 'History', title: 'Every change, with a diff.', sub: 'Restore any version in one click.' } },
    { at: at(36, 1), kind: 'clip', scene: 'history', parts: [[0, 'end']] },

    { at: at(39, 1), kind: 'card', card: { type: 'hood', title: 'Under the *hood.*', items: ['MCP server · /mcp', 'Self-hosting · ./install.sh', 'Your own AI key'] } },
    {
      at: at(41, 1),
      kind: 'card',
      card: {
        type: 'terminal',
        n: 9,
        label: 'MCP server',
        title: 'Bring your own agent.',
        sub: 'Claude Code, Claude Desktop or Cursor, through /mcp.',
        lines: [
          { kind: 'cmd', text: 'claude mcp add --transport http markoto \\' },
          { kind: 'cont', text: '  https://markoto.app/mcp \\' },
          { kind: 'cont', text: '  --header "Authorization: Bearer mkt_…"' },
          { kind: 'comment', text: `# ${mcpToolCount} tools: view_document, replace_text,` },
          { kind: 'comment', text: '#   get_workspace_graph, search_entities, …' }
        ]
      }
    },
    {
      at: at(43, 3),
      kind: 'card',
      card: {
        type: 'terminal',
        n: 10,
        label: 'Self-hosting',
        title: 'Self-host with one script.',
        sub: 'The whole stack on one Linux machine, with Docker or Podman.',
        lines: [
          { kind: 'cmd', text: `git clone ${REPO_URL}.git` },
          { kind: 'cmd', text: 'cd markoto && ./install.sh' },
          { kind: 'out', text: '==> Configuration (.env)' },
          { kind: 'ok', text: 'configuration written' },
          { kind: 'out', text: '==> Starting; waiting for the app to become healthy' },
          { kind: 'ok', text: 'app container healthy' },
          { kind: 'out', text: '==> markoto is running' }
        ]
      }
    },
    { at: at(46, 1), kind: 'card', card: { type: 'chapter', n: 11, label: 'Your AI', title: 'Bring your own key.', sub: 'OpenAI-compatible, or a local model.' } },
    // The key goes in, is verified: connected.
    { at: at(47, 3), kind: 'clip', scene: 'yours', parts: [[5.1, 7.6]] },

    { at: at(48, 3), kind: 'card', card: { type: 'chapter', n: 12, label: 'Share & export', title: 'Share a link, export the PDF.', sub: 'The PDF matches the preview.' } },
    // The share dialog opens, then its QR code.
    { at: at(50, 1), kind: 'clip', scene: 'share', parts: [[1.3, 4.4]] },
    { at: at(51, 1), kind: 'card', card: { type: 'pdf', caption: 'The exported PDF', scene: 'share' } },

    // A quick look back, landing on the four quarter-note beats of bar 52.
    { at: at(52, 1), kind: 'clip', scene: 'graph', parts: [[-1.2, 'end']] },
    { at: at(52, 2), kind: 'clip', scene: 'themes', parts: [[-0.6, 'end']] },
    { at: at(52, 3), kind: 'clip', scene: 'ai', parts: [[-0.8, 'end']] },
    { at: at(52, 4), kind: 'clip', scene: 'write', parts: [[-0.6, 'end']] },

    { at: at(53, 1), kind: 'card', card: { type: 'claim', title: 'Beautifully rendered *Markdown.*', sub: 'Write plain text. Hand over a finished document.' } },
    { at: at(54, 3), kind: 'card', card: { type: 'end', title: 'Free on *markoto.app.*', sub: 'No sign-up needed. Or host it yourself.', footer: `Source-available · ${REPO_URL.replace('https://', '')}` } }
  ]
}

/** The poster (README / watch page): the claim beside the finished report. */
export const POSTER = {
  title: 'Beautifully rendered *Markdown.*',
  body: 'A collaborative Markdown editor with a live, paginated preview.',
  action: 'Watch the demo',
  /** Clip whose last frame fills the window. */
  scene: 'write'
}
