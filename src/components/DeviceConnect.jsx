import { useState } from "react"
import {
  PROVIDERS,
  connectDemo,
  connectProvider,
  disconnectProvider,
  getIntegrationState,
  syncProvider,
} from "../services/integrations"

const button = { border: 0, borderRadius: 12, padding: "11px 16px", cursor: "pointer", fontFamily: "inherit" }

function DeviceConnect() {
  const [connections, setConnections] = useState(getIntegrationState)
  const [busy, setBusy] = useState("")
  const [message, setMessage] = useState("")

  async function connect(id) {
    setBusy(id)
    setMessage("")
    try {
      await connectProvider(id)
    } catch {
      setConnections(connectDemo(id))
      setMessage("سرور OAuth هنوز تنظیم نشده؛ اتصال آزمایشی فعال شد.")
      setBusy("")
    }
  }

  async function sync(id) {
    setBusy(id)
    try {
      await syncProvider(id)
      setConnections(getIntegrationState())
      setMessage(`همگام‌سازی ${PROVIDERS[id].name} انجام شد.`)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setBusy("")
    }
  }

  function disconnect(id) {
    setConnections(disconnectProvider(id))
    setMessage(`اتصال ${PROVIDERS[id].name} قطع شد.`)
  }

  return (
    <section dir="rtl" style={{ background: "white", padding: 25, borderRadius: 25, boxShadow: "0 10px 30px rgba(0,0,0,.08)" }}>
      <h1>🔗 اتصال سرویس‌های سلامت</h1>
      <p style={{ color: "#64748b", lineHeight: 1.9 }}>اتصال واقعی از طریق سرور امن OAuth انجام می‌شود. تا قبل از وارد کردن کلیدها می‌توانی حالت آزمایشی را بررسی کنی.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 15, marginTop: 24 }}>
        {Object.values(PROVIDERS).map((provider) => {
          const connection = connections[provider.id]
          return (
            <article key={provider.id} style={{ padding: 20, borderRadius: 20, background: connection ? "#ecfdf5" : "#f8fafc", border: `1px solid ${connection ? "#10b981" : "#e2e8f0"}` }}>
              <h2>{provider.icon} {provider.name}</h2>
              <p style={{ color: "#64748b", minHeight: 45 }}>{provider.metrics}</p>
              {connection ? (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button type="button" disabled={busy === provider.id} onClick={() => sync(provider.id)} style={{ ...button, background: "#0f766e", color: "white" }}>{busy === provider.id ? "در حال انجام…" : "همگام‌سازی"}</button>
                  <button type="button" onClick={() => disconnect(provider.id)} style={{ ...button, background: "#fee2e2", color: "#991b1b" }}>قطع اتصال</button>
                </div>
              ) : (
                <button type="button" disabled={busy === provider.id} onClick={() => connect(provider.id)} style={{ ...button, background: "#0f766e", color: "white" }}>اتصال {provider.name}</button>
              )}
              {connection?.lastSync && <small style={{ display: "block", marginTop: 12 }}>آخرین Sync: {new Date(connection.lastSync).toLocaleString("fa-IR")}</small>}
            </article>
          )
        })}
      </div>
      {message && <p role="status" style={{ marginTop: 20, padding: 14, borderRadius: 12, background: "#eff6ff" }}>{message}</p>}
    </section>
  )
}

export default DeviceConnect
