// Post-build: give German and Spanish pages the right <html lang> in the
// static HTML itself. The root layout renders lang="en" for every page and
// src/app/[lang]/layout.tsx only corrects it with a script at runtime, so
// crawlers that don't run JavaScript (Bing, most AI crawlers) read /de/ and
// /es/ pages as English. Runs last in `npm run build`, after page-dates, so
// content hashes are unaffected.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const out = process.argv[2] || 'out'
let changed = 0

function walk(dir, lang) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) { walk(p, lang); continue }
    if (!name.endsWith('.html')) continue
    const html = readFileSync(p, 'utf8')
    const next = html.replace(/<html lang="en"/, `<html lang="${lang}"`)
    if (next !== html) { writeFileSync(p, next); changed++ }
  }
}

for (const lang of ['de', 'es']) walk(join(out, lang), lang)
console.log(`html-lang: ${changed} German/Spanish pages set to their own lang`)
