import { useState } from "react"
import { getUser, saveUser } from "../utils/userStorage"

function Settings() {
  const user = getUser() || {}
  const [notifications, setNotifications] = useState(user.notifications !== false)

  function toggle() {
    const next = !notifications
    setNotifications(next)
    saveUser({ notifications: next })
  }

  return (
    <section dir="rtl" style={{ background: "white", padding: 30, borderRadius: 20, boxShadow: "0 8px 25px rgba(0,0,0,.08)" }}>
      <h1>⚙️ تنظیمات</h1>
      <div style={{ background: "#f8fafc", padding: 20, borderRadius: 15, marginTop: 20 }}><h3>👤 کاربر</h3><p>نام: {user.name || "ثبت نشده"}</p><p>ایمیل: {user.email || "ثبت نشده"}</p></div>
      <div style={{ background: "#f8fafc", padding: 20, borderRadius: 15, marginTop: 20 }}><h3>🔔 اعلان‌ها</h3><button type="button" onClick={toggle} style={{ border: 0, padding: "10px 18px", borderRadius: 10, cursor: "pointer", fontFamily: "inherit" }}>{notifications ? "فعال" : "غیرفعال"}</button></div>
      <div style={{ background: "#f8fafc", padding: 20, borderRadius: 15, marginTop: 20 }}><h3>PulseNova</h3><p>نسخه 1.0.0</p><p>داده‌های سلامت تا زمان اتصال API در حالت آزمایشی هستند.</p></div>
    </section>
  )
}

export default Settings
