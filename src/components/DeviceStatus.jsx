function DeviceStatus({ status, loading, lastSync }) {
  const connected = Boolean(status?.connected)
  const configured = status?.configured !== false
  const name = [status?.profile?.firstName, status?.profile?.lastName].filter(Boolean).join(" ")

  return (
    <section dir="rtl" className={`pn-whoop-status ${connected ? "is-connected" : ""}`}>
      <div className="pn-whoop-status__logo" aria-hidden="true">W</div>
      <div className="pn-whoop-status__copy">
        <span>اتصال اصلی</span>
        <strong>{loading ? "در حال بررسی اتصال…" : connected ? `ووپ ${name || "شما"} متصل است` : configured ? "ووپ هنوز متصل نشده" : "راه‌اندازی ووپ در انتظار کلیدهاست"}</strong>
        <small>{connected ? (lastSync ? `آخرین دریافت: ${new Date(lastSync).toLocaleString("fa-IR")}` : "آماده دریافت داده‌های جدید") : "اتصال از بخش «بیشتر ← اتصال دستگاه»"}</small>
      </div>
      <span className="pn-whoop-status__state"><i />{loading ? "بررسی" : connected ? "متصل" : "آفلاین"}</span>
    </section>
  )
}

export default DeviceStatus
