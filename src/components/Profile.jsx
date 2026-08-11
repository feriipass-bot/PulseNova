import { useState } from "react"
import { getUser, saveUser } from "../utils/userStorage"

const field = { display: "block", width: "100%", boxSizing: "border-box", padding: 12, marginTop: 8, marginBottom: 16, borderRadius: 10, border: "1px solid #cbd5e1", fontFamily: "inherit" }

function Profile() {
  const current = getUser() || {}
  const [form, setForm] = useState({ name: current.name || "", email: current.email || "", age: current.age || "", goal: current.goal || "health" })
  const [saved, setSaved] = useState(false)

  function update(key, value) {
    setForm((old) => ({ ...old, [key]: value }))
    setSaved(false)
  }

  function submit(event) {
    event.preventDefault()
    saveUser({ ...form, age: form.age ? Number(form.age) : "" })
    setSaved(true)
  }

  return (
    <section dir="rtl" style={{ maxWidth: 680, margin: "0 auto", background: "white", padding: 28, borderRadius: 24, boxShadow: "0 8px 25px rgba(0,0,0,.08)" }}>
      <h1>👤 حساب کاربری</h1>
      <form onSubmit={submit}>
        <label>نام<input required minLength="2" value={form.name} onChange={(e) => update("name", e.target.value)} style={field} /></label>
        <label>ایمیل<input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} style={field} /></label>
        <label>سن<input type="number" min="13" max="120" value={form.age} onChange={(e) => update("age", e.target.value)} style={field} /></label>
        <label>هدف
          <select value={form.goal} onChange={(e) => update("goal", e.target.value)} style={field}>
            <option value="sleep">خواب بهتر</option><option value="performance">افزایش عملکرد</option><option value="health">سلامت عمومی</option><option value="weight">کاهش وزن</option>
          </select>
        </label>
        <button type="submit" style={{ border: 0, padding: "12px 22px", borderRadius: 12, background: "#0f766e", color: "white", cursor: "pointer", fontFamily: "inherit" }}>ذخیره تغییرات</button>
        {saved && <span role="status" style={{ marginRight: 14, color: "#047857" }}>ذخیره شد.</span>}
      </form>
    </section>
  )
}

export default Profile
