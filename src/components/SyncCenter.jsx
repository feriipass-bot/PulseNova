import { useEffect, useState } from "react"
import { getWhoopData, getWhoopStatus } from "../services/integrations"

function SyncCenter() {
  const [status, setStatus] = useState(null)
  const [lastSync, setLastSync] = useState(null)
  const [message, setMessage] = useState("")
  const [busy, setBusy] = useState(true)

  useEffect(() => {
    getWhoopStatus().then(setStatus).catch((error) => setMessage(error.message)).finally(() => setBusy(false))
  }, [])

  async function sync() {
    setBusy(true)
    setMessage("در حال دریافت تازه‌ترین اطلاعات…")
    try {
      const data = await getWhoopData()
      setLastSync(data.syncedAt)
      setMessage("اطلاعات ووپ با موفقیت دریافت شد.")
    } catch (error) {
      setMessage(error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section dir="rtl" style={{ background: "white", padding: 30, borderRadius: 20, boxShadow: "0 8px 25px rgba(0,0,0,.08)" }}>
      <h1>مرکز دریافت اطلاعات</h1>
      <p style={{ color: "#64748b", lineHeight: 1.9 }}>اطلاعات PulseNova مستقیماً از حساب WHOOP متصل‌شده دریافت می‌شود.</p>
      <div style={{ background: status?.connected ? "#ecfdf5" : "#f8fafc", padding: 18, borderRadius: 14, marginTop: 16, border: `1px solid ${status?.connected ? "#a7f3d0" : "#e2e8f0"}` }}>
        <strong>WHOOP</strong>
        <span style={{ display: "block", marginTop: 6, color: "#64748b" }}>{busy && !status ? "در حال بررسی…" : status?.connected ? "متصل و آماده دریافت" : "هنوز متصل نشده است"}</span>
        {lastSync && <small style={{ display: "block", marginTop: 6 }}>آخرین دریافت: {new Date(lastSync).toLocaleString("fa-IR")}</small>}
      </div>
      <button type="button" disabled={busy || !status?.connected} onClick={sync} style={{ marginTop: 20, border: 0, padding: "12px 20px", borderRadius: 12, background: status?.connected ? "#0f766e" : "#94a3b8", color: "white", cursor: status?.connected ? "pointer" : "not-allowed", fontFamily: "inherit", fontWeight: 800 }}>{busy && status ? "در حال دریافت…" : "دریافت اطلاعات تازه"}</button>
      {message && <p role="status">{message}</p>}
    </section>
  )
}

export default SyncCenter
