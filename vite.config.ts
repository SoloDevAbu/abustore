import { readFile } from 'node:fs/promises'
import { defineConfig } from 'vite'

export default defineConfig({
  appType: 'mpa',
  oxc: { jsx: { runtime: 'automatic' } },
  plugins: [{
    name: 'abu-local-prerender',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !['GET', 'HEAD'].includes(req.method ?? '')) return next()
        if (req.headers['sec-fetch-dest'] && req.headers['sec-fetch-dest'] !== 'document') return next()
        const path = new URL(req.url, 'http://localhost').pathname
        if (path.startsWith('/@') || (path.includes('.') && !path.endsWith('.html'))) return next()
        try {
          const renderer = await server.ssrLoadModule('/src/render.tsx')
          const template = await server.transformIndexHtml(req.url, await readFile('index.html', 'utf8'))
          const page = renderer.resolveRoute(path)
          res.writeHead(page ? 200 : 404, { 'content-type': 'text/html; charset=utf-8' })
          res.end(req.method === 'HEAD' ? undefined : renderer.renderDocument(template, page))
        } catch (error) {
          if (error instanceof Error) server.ssrFixStacktrace(error)
          next(error)
        }
      })
    },
  }],
})
