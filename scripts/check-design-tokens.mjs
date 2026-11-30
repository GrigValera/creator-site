import { readFile } from 'node:fs/promises'

// New shared components must take colors from tokens.css. Legacy section styles
// are migrated during their own visual review, without blocking unrelated work.
const files = [
  'src/shared/ui/Action.module.css',
  'src/shared/ui/Icon.module.css',
  'src/shared/ui/TextField.module.css',
  'src/styleguide/styleguide.module.css',
]

const violations = []
for (const file of files) {
  const css = await readFile(new URL(`../${file}`, import.meta.url), 'utf8')
  if (/(#[\da-fA-F]{3,8}\b|\brgba?\(|\bhsla?\()/u.test(css)) violations.push(file)
}
if (violations.length) {
  console.error(`Use design tokens for color values in: ${violations.join(', ')}`)
  process.exitCode = 1
} else console.log(`Design token check passed (${files.length} shared CSS files)`)
