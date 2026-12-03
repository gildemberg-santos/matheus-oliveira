import { createServer } from 'node:http'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const distDir = resolve(__dirname, '../dist')
const port = Number(process.env.PRERENDER_PORT || 4173)

const routes = [
  '/',
  '/sobre',
  '/projetos/follow-up-24h',
  '/projetos/whatsapp-suite',
  '/projetos/shopbot',
  '/projetos/reduzindo-tempo-entrega',
  '/404',
]

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
}

function serveFile(filePath, res) {
  const ext = extname(filePath).toLowerCase()
  const contentType = mimeTypes[ext] || 'application/octet-stream'
  res.writeHead(200, { 'Content-Type': contentType })
  res.end(readFileSync(filePath))
}

function startServer() {
  const server = createServer((req, res) => {
    const url = new URL(req.url || '/', `http://127.0.0.1:${port}`)
    const pathname = decodeURIComponent(url.pathname)
    const cleanPath = pathname === '/' ? '/index.html' : pathname
    const filePath = join(distDir, cleanPath)

    if (existsSync(filePath) && !filePath.endsWith('/')) {
      serveFile(filePath, res)
      return
    }

    const indexPath = join(filePath, 'index.html')
    if (existsSync(indexPath)) {
      serveFile(indexPath, res)
      return
    }

    serveFile(join(distDir, 'index.html'), res)
  })

  return new Promise((resolveServer) => {
    server.listen(port, '127.0.0.1', () => resolveServer(server))
  })
}

async function launchBrowser() {
  let puppeteer
  try {
    puppeteer = await import('puppeteer-core')
  } catch {
    console.warn('puppeteer-core não instalado; prerender ignorado.')
    return null
  }

  const executablePath =
    process.env.PUPPETEER_EXECUTABLE_PATH ||
    [
      '/usr/bin/google-chrome-stable',
      '/usr/bin/google-chrome',
      '/usr/bin/chromium-browser',
      '/usr/bin/chromium',
    ].find((p) => existsSync(p))

  if (!executablePath) {
    console.warn('Chrome/Chromium não encontrado; prerender ignorado.')
    return null
  }

  return puppeteer.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  })
}

function routeToFile(route) {
  if (route === '/') return join(distDir, 'index.html')
  const clean = route.replace(/^\/+|\/+$/g, '')
  return join(distDir, clean, 'index.html')
}

async function prerender() {
  if (!existsSync(distDir)) {
    throw new Error('dist/ não encontrado. Execute o build antes do prerender.')
  }

  const browser = await launchBrowser()
  if (!browser) return

  const server = await startServer()
  try {
    const page = await browser.newPage()
    await page.setViewport({ width: 1280, height: 720 })

    for (const route of routes) {
      const url = `http://127.0.0.1:${port}${route}`
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 })
      await page.waitForSelector('title')
      await new Promise((r) => setTimeout(r, 250))

      const html = await page.content()
      const filePath = routeToFile(route)
      mkdirSync(dirname(filePath), { recursive: true })
      writeFileSync(filePath, html, 'utf-8')
      if (route === '/404') {
        writeFileSync(join(distDir, '404.html'), html, 'utf-8')
        console.log('prerendered: /404 -> dist/404.html')
      }
      console.log(`prerendered: ${route} -> ${filePath}`)
    }
  } finally {
    await browser.close()
    await new Promise((resolveClose) => server.close(resolveClose))
  }
}

prerender().catch((error) => {
  console.error(error)
  process.exit(1)
})
