// The repository's text candidates for the repo checks: tracked and untracked
// (not ignored) files, minus the excluded paths.
import { execFileSync } from 'node:child_process'
import { statSync } from 'node:fs'
import { join } from 'node:path'

// git lists an untracked symlink to a directory as a path: only regular files are read.
function isFile(path) {
  return statSync(path, { throwIfNoEntry: false })?.isFile() ?? false
}

/** Paths relative to `root`, without those matching any of `exclude`. */
export function listRepoFiles(root, exclude) {
  return execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 1 << 28
  })
    .split('\0')
    .filter(f => f && !exclude.some(re => re.test(f)) && isFile(join(root, f)))
}
