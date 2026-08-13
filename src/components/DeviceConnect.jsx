import { useEffect, useState } from "react"
import {
  PROVIDERS,
  connectProvider,
  consumeWhoopNotice,
  disconnectProvider,
  getWhoopData,
  getWhoopStatus,
} from "../services/integrations"

const button = { border: 0, borderRadius: 12, padding: "11px 16px", cursor: "pointer", fontFamily: "inherit", fontWeight: 800 }

function DeviceConnect() {
  const [status, setStatus] = useState({ configured: true, connected: false })
  const [busy, setBusy] = useState("status")
  const [message, setMessage] = useState("")
  const [lastSync, setLastSync] = useState(null)

  useEffect(() => {
    const notice = consumeWhoopNotice()
    if (notice === "connected") setMessage("اتصال ووپ با موفقیت انجام شد.")
    else if (notice) setMessage("اتصال کامل نشد. لطفاً دوباره تلاش کنید.")

    getWhoopStatus()
      .then(setStatus)
      .catch((error) => setMessage(error.message))
      .finally(() => setBusy(""))
  }, [])

  async function connect() {
    setBusy("connect")
    setMessage("")
    try {
      await connectProvider("whoop")
    } catch (error) {
      setMessage(error.message)
      setBusy("")
    }
  }

  async function sync() {
    setBusy("sync")
    setMessage("")
    try {
      const data = await getWhoopData()
      setLastSync(data.syncedAt)
      setMessage("اطلاعات تازه از ووپ دریافت شد.")
    } catch (error) {
      setMessage(error.message)
    } finally {
      setBusy("")
    }
  }

  async function disconnect() {
    if (!window.confirm("اتصال ووپ قطع و توکن‌های ذخیره‌شده حذف شوند؟")) return
    setBusy("disconnect")
    setMessage("")
    try {
      await disconnectProvider("whoop")
      setStatus({ ...status, connected: false, profile: null })
      setLastSync(null)
      setMessage("اتصال ووپ قطع و اطلاعات دسترسی حذف شد.")
    } catch (error) {
      setMessage(error.message)
    } finally {
      setBusy("")
    }
  }

  const name = [status.profile?.firstName, status.profile?.lastName].filter(Boolean).join(" ")

  return (
    <section dir="rtl" className="pn-connect-page">
      <header className="pn-connect-page__header">
        <span>اتصال امن دستگاه</span>
        <h1>اول WHOOP، بعد همه‌چیز</h1>
        <p>PulseNova اطلاعات ریکاوری، خواب، فشار روزانه و ضربان را با اجازه شما از WHOOP می‌گیرد و ساده و فارسی نمایش می‌دهد.</p>
      </header>

      <article className={`pn-provider-card pn-provider-card--primary ${status.connected ? "is-connected" : ""}`}>
        <div className="pn-provider-card__mark">W</div>
        <div className="pn-provider-card__copy">
          <small>اتصال اصلی PulseNova</small>
          <h2>WHOOP</h2>
          <p>{status.connected ? `${name || "حساب شما"} متصل است و آماده دریافت داده‌های تازه است.` : "Recovery · Sleep · Strain · HRV · Heart Rate"}</p>
          {!status.configured && <p className="pn-provider-card__warning">کلیدهای اپ WHOOP هنوز روی سرور ثبت نشده‌اند.</p>}
          {lastSync && <small>آخرین دریافت: {new Date(lastSync).toLocaleString("fa-IR")}</small>}
        </div>
        <div className="pn-provider-card__actions">
          {status.connected ? (
            <>
              <button type="button" disabled={Boolean(busy)} onClick={sync} style={{ ...button, background: "#0f766e", color: "white" }}>{busy === "sync" ? "در حال دریافت…" : "دریافت تازه"}</button>
              <button type="button" disabled={Boolean(busy)} onClick={disconnect} style={{ ...button, background: "#fee2e2", color: "#991b1b" }}>{busy === "disconnect" ? "در حال قطع…" : "قطع اتصال"}</button>
            </>
          ) : (
            <button type="button" disabled={Boolean(busy) || !status.configured} onClick={connect} style={{ ...button, background: status.configured ? "#0f766e" : "#94a3b8", color: "white", cursor: status.configured ? "pointer" : "not-allowed" }}>
              {busy === "status" ? "در حال بررسی…" : busy === "connect" ? "در حال انتقال به WHOOP…" : "اتصال امن WHOOP"}
            </button>
          )}
        </div>
      </article>

      <div className="pn-coming-providers">
        {[PROVIDERS.garmin, PROVIDERS.fitbit].map((provider) => (
          <article key={provider.id} className="pn-provider-card is-disabled">
            <div className="pn-provider-card__mark">{provider.icon}</div>
            <div className="pn-provider-card__copy">
              <small>به‌زودی</small>
              <h2>{provider.name}</h2>
              <p>{provider.metrics}</p>
            </div>
          </article>
        ))}
      </div>

      <p className="pn-connect-page__privacy">توکن‌های دسترسی فقط روی سرور و به‌صورت رمزگذاری‌شده نگهداری می‌شوند. هر زمان بخواهید می‌توانید اتصال را قطع کنید.</p>
      {message && <p role="status" className="pn-connect-page__message">{message}</p>}
    </section>
  )
}

export default DeviceConnect
