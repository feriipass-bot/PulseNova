import { getConnectedDevice, getLastSync } from "../utils/deviceHealth"

function DeviceStatus() {
  const device = getConnectedDevice()
  const sync = getLastSync()
  const isWhoop = device?.toLowerCase().includes("whoop")

  return (
    <section dir="rtl" className={`pn-whoop-status ${device ? "is-connected" : ""}`}>
      <div className="pn-whoop-status__logo" aria-hidden="true">W</div>
      <div className="pn-whoop-status__copy">
        <span>اتصال اصلی</span>
        <strong>{device ? (isWhoop ? "ووپ متصل است" : `${device} متصل است`) : "ووپ هنوز متصل نشده"}</strong>
        <small>{device ? (sync ? `آخرین همگام‌سازی: ${sync}` : "آماده دریافت داده‌های جدید") : "اتصال از بخش «بیشتر ← اتصال دستگاه»"}</small>
      </div>
      <span className="pn-whoop-status__state"><i />{device ? "متصل" : "آفلاین"}</span>
    </section>
  )
}

export default DeviceStatus
