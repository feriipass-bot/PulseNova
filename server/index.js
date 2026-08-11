import http from "node:http"
import crypto from "node:crypto"
import { URL, URLSearchParams } from "node:url"

const port = Number(process.env.PORT || 8787)
const appOrigin = process.env.APP_ORIGIN || "http://localhost:5173"
const apiOrigin = process.env.API_ORIGIN || `http://localhost:${port}`
const sessions = new Map()
const pendingStates = new Map()

const providers = {
  whoop: {
    clientId: process.env.WHOOP_CLIENT_ID,
    clientSecret: process.env.WHOOP_CLIENT_SECRET,
    authorizeUrl: "https://api.prod.whoop.com/oauth/oauth2/auth",
    tokenUrl: "https://api.prod.whoop.com/oauth/oauth2/token",
    scopes: "offline read:recovery read:cycles read:workout read:sleep read:profile read:body_measurement",
    profileUrl: "https://api.prod.whoop.com/developer/v2/user/profile/basic",
  },
  fitbit: {
    clientId: process.env.FITBIT_CLIENT_ID,
    clientSecret: process.env.FITBIT_CLIENT_SECRET,
    authorizeUrl: "https://www.fitbit.com/oauth2/authorize",
    tokenUrl: "https://api.fitbit.com/oauth2/token",
    scopes: "activity heartrate profile sleep",
    profileUrl: "https://api.fitbit.com/1/user/-/profile.json",
  },
  garmin: {
    clientId: process.env.GARMIN_CLIENT_ID,
    clientSecret: process.env.GARMIN_CLIENT_SECRET,
    authorizeUrl: process.env.GARMIN_AUTHORIZE_URL,
    tokenUrl: process.env.GARMIN_TOKEN_URL,
    scopes: process.env.GARMIN_SCOPES || "",
    profileUrl: process.env.GARMIN_PROFILE_URL,
  },
}

function json(res, status, payload, extraHeaders = {}) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": appOrigin,
    "Access-Control-Allow-Credentials": "true",
    ...extraHeaders,
  })
  res.end(JSON.stringify(payload))
}

function getCookies(req) {
  return Object.fromEntries((req.headers.cookie || "").split(";").filter(Boolean).map((part) => {
    const [name, ...value] = part.trim().split("=")
    return [name, decodeURIComponent(value.join("="))]
  }))
}

function getSession(req) {
  const id = getCookies(req).pulsenova_session
  return id ? { id, data: sessions.get(id) } : null
}

function providerOrError(id) {
  const provider = providers[id]
  if (!provider) throw new Error("ارائه‌دهنده نامعتبر است.")
  if (!provider.clientId || !provider.clientSecret || !provider.authorizeUrl || !provider.tokenUrl) {
    throw new Error(`تنظیمات OAuth سرویس ${id} کامل نیست.`)
  }
  return provider
}

async function exchangeCode(providerId, code, redirectUri) {
  const provider = providerOrError(providerId)
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri,
    client_id: provider.clientId,
    client_secret: provider.clientSecret,
  })
  const headers = { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" }
  if (providerId === "fitbit") headers.Authorization = `Basic ${Buffer.from(`${provider.clientId}:${provider.clientSecret}`).toString("base64")}`
  const response = await fetch(provider.tokenUrl, {
    method: "POST",
    headers,
    body,
  })
  const payload = await response.json()
  if (!response.ok) throw new Error(payload.error_description || payload.errors?.[0]?.message || "دریافت Token ناموفق بود.")
  return { ...payload, expires_at: Math.floor(Date.now() / 1000) + Number(payload.expires_in || 3600) }
}

async function refreshToken(providerId, token) {
  if (!token.refresh_token) return token
  const provider = providerOrError(providerId)
  const body = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: token.refresh_token,
    client_id: provider.clientId,
    client_secret: provider.clientSecret,
  })
  const headers = { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" }
  if (providerId === "fitbit") headers.Authorization = `Basic ${Buffer.from(`${provider.clientId}:${provider.clientSecret}`).toString("base64")}`
  const response = await fetch(provider.tokenUrl, { method: "POST", headers, body })
  if (!response.ok) throw new Error("نوسازی Token ناموفق بود.")
  const payload = await response.json()
  return { ...payload, expires_at: Math.floor(Date.now() / 1000) + Number(payload.expires_in || 3600) }
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") return json(res, 204, {})
  const url = new URL(req.url, apiOrigin)
  const authorizeMatch = url.pathname.match(/^\/api\/integrations\/(whoop|garmin|fitbit)\/authorize$/)
  const callbackMatch = url.pathname.match(/^\/api\/oauth\/(whoop|garmin|fitbit)\/callback$/)
  const syncMatch = url.pathname.match(/^\/api\/integrations\/(whoop|garmin|fitbit)\/sync$/)

  try {
    if (req.method === "GET" && authorizeMatch) {
      const providerId = authorizeMatch[1]
      const provider = providerOrError(providerId)
      const state = crypto.randomBytes(24).toString("hex")
      pendingStates.set(state, { providerId, expiresAt: Date.now() + 10 * 60_000 })
      const redirectUri = `${apiOrigin}/api/oauth/${providerId}/callback`
      const authorizationUrl = new URL(provider.authorizeUrl)
      authorizationUrl.search = new URLSearchParams({ response_type: "code", client_id: provider.clientId, redirect_uri: redirectUri, scope: provider.scopes, state }).toString()
      return json(res, 200, { authorizationUrl: authorizationUrl.toString() })
    }

    if (req.method === "GET" && callbackMatch) {
      const providerId = callbackMatch[1]
      const state = url.searchParams.get("state")
      const code = url.searchParams.get("code")
      const pending = pendingStates.get(state)
      pendingStates.delete(state)
      if (!code || !pending || pending.providerId !== providerId || pending.expiresAt < Date.now()) throw new Error("درخواست OAuth معتبر نیست یا منقضی شده است.")
      const redirectUri = `${apiOrigin}/api/oauth/${providerId}/callback`
      const token = await exchangeCode(providerId, code, redirectUri)
      const existingSession = getSession(req)
      const sessionId = existingSession?.id || crypto.randomBytes(32).toString("hex")
      const sessionData = existingSession?.data || { tokens: {} }
      sessionData.tokens[providerId] = token
      sessions.set(sessionId, sessionData)
      res.writeHead(302, {
        Location: `${appOrigin}/?connected=${providerId}`,
        "Set-Cookie": `pulsenova_session=${sessionId}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000${process.env.NODE_ENV === "production" ? "; Secure" : ""}`,
      })
      return res.end()
    }

    if (req.method === "POST" && syncMatch) {
      const providerId = syncMatch[1]
      const session = getSession(req)
      let token = session?.data?.tokens?.[providerId]
      if (!token) return json(res, 401, { error: "ابتدا سرویس را متصل کنید." })
      if (token.expires_at && token.expires_at * 1000 < Date.now() + 60_000) {
        token = await refreshToken(providerId, token)
        session.data.tokens[providerId] = token
      }
      const provider = providerOrError(providerId)
      let profile = null
      if (provider.profileUrl) {
        const response = await fetch(provider.profileUrl, { headers: { Authorization: `Bearer ${token.access_token}`, Accept: "application/json" } })
        if (response.ok) profile = await response.json()
      }
      return json(res, 200, { provider: providerId, syncedAt: new Date().toISOString(), profile })
    }

    if (req.method === "GET" && url.pathname === "/api/health") return json(res, 200, { status: "ok" })
    return json(res, 404, { error: "مسیر پیدا نشد." })
  } catch (error) {
    return json(res, 400, { error: error.message })
  }
})

server.listen(port, () => {
  console.log(`PulseNova integration server: ${apiOrigin}`)
})
