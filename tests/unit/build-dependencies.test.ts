import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, it } from 'vitest'

// Exercise the installed glob dependency directly. Archiver 8 no longer ships
// archiver-utils, so the test must not depend on that removed private package.
const nitroRequire = createRequire(import.meta.resolve('nitropack'))
const glob = nitroRequire('glob') as {
  globSync: (
    patterns: string[],
    options: { cwd: string; dot?: boolean; nodir?: boolean; ignore?: string[] },
  ) => string[]
}

it('preserves Nitro archive file expansion with the upgraded glob dependency', async () => {
  const cwd = await mkdtemp(join(tmpdir(), 'nanofeed-archive-'))
  try {
    await mkdir(join(cwd, 'nested'))
    for (const file of ['index.txt', '.config', 'nested/post.txt', 'nested/skip.txt']) {
      await writeFile(join(cwd, file), file)
    }

<<<<<<< HEAD
    expect(
      glob
        .globSync(['**/*', '!**/skip.txt'], { cwd, dot: true, nodir: true })
        .sort(),
    ).toEqual(['.config', 'index.txt', 'nested/post.txt'])
=======
    expect(glob.globSync(['**/*', '!**/skip.txt'], { cwd, dot: true, nodir: true })).toEqual([
      '.config',
      'index.txt',
      'nested/post.txt',
    ])
>>>>>>> 06f519d (test: improve formatting of glob dependency test assertions)
  } finally {
    await rm(cwd, { recursive: true, force: true })
  }
})
