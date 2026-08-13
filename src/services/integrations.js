const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "")

export const PROVIDERS = {
  whoop: { id: "whoop", name: "WHOOP", icon: "W", metrics: "Recovery • Strain • Sleep • HRV", available: true },
  garmin: { id: "garmin", name: "Garmin", icon: "G", metrics: "خواب، ضربان و فعالیت", available: false },
  fitbit: { id: "fitbit", name: "Fitbit", icon: "F", metrics: "قدم، خواب و ضربان", available: false },
}

async function readResponse(response, fallbackMessage) {
  const payload = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(payload.error || fallbackMessage)
  return payload
}

function announce(status) {
  window.dispatchEvent(new CustomEvent("pulsenova:whoop", { detail: status }))
  return status
}

export function consumeOAuthResult() {
  const url = new URL(window.location.href)
  const connected = url.searchParams.get("connected")
  const error = url.searchParams.get("whoop_error")
  if (connected !== "whoop" && !error) return null

  sessionStorage.setItem(
    "pulsenova_whoop_oauth_notice",
    connected === "whoop" ? "connected" : error,
  )
  url.searchParams.delete("connected")
  url.searchParams.delete("whoop_error")
  window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`)
  return "whoop"
}

export function consumeWhoopNotice() {
  const notice = sessionStorage.getItem("pulsenova_whoop_oauth_notice")
  sessionStorage.removeItem("pulsenova_whoop_oauth_notice")
  return notice
}

export async function getWhoopStatus() {
  const response = await fetch(`${API_BASE}/api/whoop/status`, {
    headers: { Accept: "application/json" },
    credentials: "include",
    cache: "no-store",
  })
  return announce(await readResponse(response, "وضعیت اتصال ووپ دریافت نشد."))
}

export async function getWhoopData() {
  const response = await fetch(`${API_BASE}/api/whoop/data`, {
    headers: { Accept: "application/json" },
    credentials: "include",
    cache: "no-store",
  })
  return readResponse(response, "داده‌های ووپ دریافت نشد.")
}

export async function connectProvider(providerId) {
  if (providerId !== "whoop") throw new Error("این اتصال هنوز آماده نشده است.")
  const response = await fetch(`${API_BASE}/api/whoop/authorize`, {
    headers: { Accept: "application/json" },
    credentials: "include",
    cache: "no-store",
  })
  const payload = await readResponse(response, "شروع اتصال ووپ انجام نشد.")
  if (!payload.authorizationUrl) throw new Error("آدرس تأیید WHOOP دریافت نشد.")
  window.location.assign(payload.authorizationUrl)
}

export async function disconnectProvider(providerId) {
  if (providerId !== "whoop") return { disconnected: true }
  const response = await fetch(`${API_BASE}/api/whoop/disconnect`, {
    method: "POST",
    credentials: "include",
    headers: { Accept: "application/json" },
  })
  const payload = await readResponse(response, "قطع اتصال ووپ انجام نشد.")
  announce({ configured: true, connected: false, provider: null })
  return payload
}

export async function syncProvider(providerId) {
  if (providerId !== "whoop") throw new Error("این سرویس هنوز آماده نشده است.")
  return getWhoopData()
}
