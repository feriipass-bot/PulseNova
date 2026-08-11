import { useState } from "react"
import { getIntegrationState, PROVIDERS, syncProvider } from "../services/integrations"

function SyncCenter() {
  const [connections, setConnections] = useState(getIntegrationState)
  const [message, setMessage] = useState("")
  const ids = Object.keys(connections)

  async function syncAll() {
    setMessage("در حال همگام‌سازی…")
    const results = await Promise.allSettled(ids.map(syncProvider))
    setConnections(getIntegrationState())
    const failures = results.filter((result) => result.status === "rejected").length
    setMessage(failures ? `${failures} سرویس همگام نشد.` : "همه سرویس‌ها همگام شدند.")
  }

  return (
    <section dir="rtl" style={{ background: "white", padding: 30, borderRadius: 20, boxShadow: "0 8px 25px rgba(0,0,0,.08)" }}>
      <h1>🔄 مرکز همگام‌سازی</h1>
      {ids.length === 0 ? <p>هنوز سرویسی متصل نشده است.</p> : ids.map((id) => <div key={id} style={{ background: "#f8fafc", padding: 16, borderRadius: 12, marginTop: 10 }}><strong>{PROVIDERS[id]?.name || id}</strong><span style={{ marginRight: 12 }}>{connections[id].lastSync ? `آخرین Sync: ${new Date(connections[id].lastSync).toLocaleString("fa-IR")}` : "آماده همگام‌سازی"}</span></div>)}
      <button type="button" disabled={!ids.length} onClick={syncAll} style={{ marginTop: 20, border: 0, padding: "12px 20px", borderRadius: 12, background: ids.length ? "#0f766e" : "#94a3b8", color: "white", cursor: ids.length ? "pointer" : "not-allowed", fontFamily: "inherit" }}>همگام‌سازی همه</button>
      {message && <p role="status">{message}</p>}
    </section>
  )
}

export default SyncCenter
