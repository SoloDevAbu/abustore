import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { practiceFiles } from '../.build/render.js'

test('practice files preserve exact synthetic input bytes and are not sitemap entries', () => {
  const files = practiceFiles.map(({path}) => path).sort()
  assert.deepEqual(files, [
    '/samples/compare-json-api-responses-offline/original.json',
    '/samples/compare-json-api-responses-offline/revised.json',
    '/samples/search-inside-files-mac-windows/filename-only.txt',
    '/samples/search-inside-files-mac-windows/notes.txt',
  ])
  for (const {path, content} of practiceFiles) {
    assert.equal(readFileSync(join('dist', path), 'utf8'), content)
  }
  const original = readFileSync('dist/samples/compare-json-api-responses-offline/original.json', 'utf8')
  const revised = readFileSync('dist/samples/compare-json-api-responses-offline/revised.json', 'utf8')
  for (const raw of [original, revised]) {
    assert.match(raw, /"id": 9007199254740993\b/)
    assert.doesNotMatch(raw, /9007199254740992/)
  }
  assert.match(original, /"status": "pending"/)
  assert.match(revised, /"status": "active"/)
  assert.equal(readFileSync('dist/samples/search-inside-files-mac-windows/notes.txt', 'utf8'), 'The sample phrase is copper lighthouse.\n')
  assert.equal(readFileSync('dist/samples/search-inside-files-mac-windows/filename-only.txt', 'utf8'), 'This file is the filename-only control.\n')
  assert.match(readFileSync('dist/_headers','utf8'), /\/samples\/\*\s+X-Robots-Tag: noindex/)
  if (existsSync('dist/sitemap.xml')) assert.doesNotMatch(readFileSync('dist/sitemap.xml', 'utf8'), /\/samples\//)
})
