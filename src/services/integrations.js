const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8787"

export const PROVIDERS = {
  whoop: { id: "whoop", name: "WHOOP", icon: "🟢", metrics: "Recovery • Strain • Sleep • HRV" },
  garmin: { id: "garmin", name: "Garmin", icon: "⌚", metrics: "Heart Rate • Sleep • Stress • Activity" },
  fitbit: { id: "fitbit", name: "Fitbit", icon: "🔵", metrics: "Steps • Sleep • Heart Rate • Activity" },
}

const key = "pulsenova_integrations"

export function getIntegrationState() {
  try {
    return JSON.parse(localStorage.getItem(key)) || {}
  } catch {
    return {}
  }
}

function saveIntegrationState(state) {
  localStorage.setItem(key, JSON.stringify(state))
  window.dispatchEvent(new CustomEvent("pulsenova:integrations", { detail: state }))
}

export function consumeOAuthResult() {
  const url = new URL(window.location.href)
  const providerId = url.searchParams.get("connected")
  if (!PROVIDERS[providerId]) return null
  const state = getIntegrationState()
  state[providerId] = { status: "connected", connectedAt: new Date().toISOString(), lastSync: null }
  saveIntegrationState(state)
  url.searchParams.delete("connected")
  window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`)
  return providerId
}

export async function connectProvider(providerId) {
  const response = await fetch(`${API_BASE}/api/integrations/${providerId}/authorize`, {
    headers: { Accept: "application/json" },
    credentials: "include",
  })
  if (!response.ok) throw new Error("سرور اتصال در دسترس نیست.")
  const payload = await response.json()
  if (!payload.authorizationUrl) throw new Error("آدرس احراز هویت دریافت نشد.")
  window.location.assign(payload.authorizationUrl)
}

export function connectDemo(providerId) {
  const state = getIntegrationState()
  state[providerId] = { status: "demo", connectedAt: new Date().toISOString(), lastSync: null }
  saveIntegrationState(state)
  return state
}

export function disconnectProvider(providerId) {
  const state = getIntegrationState()
  delete state[providerId]
  saveIntegrationState(state)
  return state
}

export async function syncProvider(providerId) {
  const state = getIntegrationState()
  const item = state[providerId]
  if (!item) throw new Error("این سرویس متصل نیست.")

  if (item.status === "demo") {
    item.lastSync = new Date().toISOString()
    saveIntegrationState(state)
    return { provider: providerId, syncedAt: item.lastSync, mode: "demo" }
  }

  const response = await fetch(`${API_BASE}/api/integrations/${providerId}/sync`, { method: "POST", credentials: "include" })
  if (!response.ok) throw new Error("همگام‌سازی انجام نشد.")
  const payload = await response.json()
  item.lastSync = payload.syncedAt || new Date().toISOString()
  saveIntegrationState(state)
  return payload
}
