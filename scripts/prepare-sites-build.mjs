import { mkdir, writeFile } from "node:fs/promises"

const worker = `export default {
  async fetch(request, env) {
    if (!env.ASSETS) {
      return new Response("Static asset binding is unavailable.", { status: 503 })
    }

    const response = await env.ASSETS.fetch(request)
    const acceptsHtml = request.headers.get("accept")?.includes("text/html")

    if (response.status === 404 && acceptsHtml) {
      const fallbackUrl = new URL("/index.html", request.url)
      return env.ASSETS.fetch(new Request(fallbackUrl, request))
    }

    return response
  }
}
`

await mkdir("dist/server", { recursive: true })
await writeFile("dist/server/index.js", worker)
