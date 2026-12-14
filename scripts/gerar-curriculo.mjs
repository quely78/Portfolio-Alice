// Gera public/curriculo-alice-sombra.pdf a partir de curriculo/curriculo.html
// usando o Chrome (ou o Edge) em modo headless. Uso: npm run curriculo
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const browsers = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
]
const browser = browsers.find(existsSync)
if (!browser) throw new Error('Não achei Chrome nem Edge instalados.')

const html = pathToFileURL(resolve('curriculo/curriculo.html')).href
const pdf = resolve('public/curriculo-alice-sombra.pdf')
const profile = mkdtempSync(join(tmpdir(), 'curriculo-'))

execFileSync(browser, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${profile}`, `--print-to-pdf=${pdf}`, html], { stdio: 'inherit' })
console.log(`Currículo gerado em ${pdf}`)
