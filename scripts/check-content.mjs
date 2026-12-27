// Fails while any [Kaylee: ...] placeholder is left in src/data, so unfinished copy can't ship.
import { readdirSync, readFileSync } from 'node:fs'
import process from 'node:process'

const folder = new URL('../src/data/', import.meta.url)
const found = readdirSync(folder).flatMap((file) =>
  readFileSync(new URL(file, folder), 'utf8')
    .split('\n')
    .flatMap((line, i) => (line.includes('[Kaylee') ? [`src/data/${file}:${i + 1}  ${line.trim()}`] : [])),
)

if (found.length > 0) {
  console.error(`Placeholders left to fill in:\n${found.join('\n')}`)
  process.exitCode = 1
} else {
  console.log('No placeholders left in src/data.')
}
