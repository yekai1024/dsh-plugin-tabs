import fs from 'node:fs/promises'
import path from 'node:path'

// Serves the stylesheet next to this module as /plugin-tabs/styles.css
export const inject = ['webServer']
const route = '/plugin-tabs/styles.css'

export function apply(ctx) {
  const file = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), 'styles.css')
  ctx.effect(() => ctx.webServer.register({ kind: 'exact', path: route, async handler(req, res) {
    try {
      const css = await fs.readFile(file, 'utf8')
      res.writeHead(200, { 'Content-Type': 'text/css; charset=utf-8', 'Cache-Control': 'no-store' })
      res.end(css)
    } catch { res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('not found') }
  } }), 'plugin-tabs: stylesheet')
}
