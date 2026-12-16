import http from 'node:http'
import { readFile } from 'node:fs/promises'
const types = {html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',svg:'image/svg+xml',webp:'image/webp',png:'image/png',ico:'image/x-icon'}
http.createServer(async (request,response) => {
  const route = new URL(request.url,'http://localhost').pathname.replace(/^\/(alpha-infinity\/)?/,'') || 'index.html'
  const type = types[route.split('.').pop()]
  try {
    if (!type || !/^(?:assets\/)?[a-z0-9-]+\.[a-z]+$/.test(route)) throw Error()
    const body = await readFile(new URL('../'+route,import.meta.url))
    response.writeHead(200,{'Content-Type':type, 'Cache-Control':'no-store'})
    response.end(body)
  } catch {
    response.writeHead(404).end('Page unavailable')
  }
}).listen(4197,'127.0.0.1',()=>console.log('http://127.0.0.1:4197/'))
