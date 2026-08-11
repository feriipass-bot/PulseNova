import { getConnectedDevice, getLastSync } from "../utils/deviceHealth"

function DeviceStatus() {
  const device = getConnectedDevice()
  const sync = getLastSync()

  return (
    <section dir="rtl" className={`pn-device-status ${device ? "is-connected" : ""}`}>
      <div className="pn-device-status__mark" aria-hidden="true">
        <span />
      </div>
      <div className="pn-device-status__copy">
        <span>وضعیت اتصال</span>
        <h2>{device ? `${device} آماده همگام‌سازی است` : "هنوز دستگاهی متصل نشده"}</h2>
        <p>{device ? (sync ? `آخرین همگام‌سازی: ${sync}` : "اتصال برقرار است؛ هنوز داده‌ای همگام نشده.") : "برای دریافت داده واقعی، WHOOP، Garmin یا Fitbit را از بخش اتصال دستگاه اضافه کن."}</p>
      </div>
      <div className="pn-device-status__state">
        <i />
        {device ? "متصل" : "آفلاین"}
      </div>
    </section>
  )
}

export default DeviceStatus
