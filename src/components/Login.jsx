import { useState } from "react"
import { saveUser } from "../utils/userStorage"
import BrandMark from "./BrandMark"

function Login({ onLogin }) {
  const [name, setName] = useState("")
  const [error, setError] = useState("")

  function submit(event) {
    event.preventDefault()
    const cleanName = name.trim()

    if (cleanName.length < 2) {
      setError("لطفاً نام خود را با حداقل دو حرف وارد کنید.")
      return
    }

    const user = saveUser({
      name: cleanName,
      loggedIn: true,
      createdAt: new Date().toISOString(),
    })
    onLogin(user)
  }

  return (
    <main dir="rtl" className="pn-login">
      <div className="pn-login__aurora pn-login__aurora--one" />
      <div className="pn-login__aurora pn-login__aurora--two" />

      <section className="pn-login__card">
        <BrandMark size={58} withName />

        <div className="pn-login__intro">
          <span className="pn-eyebrow">داشبورد شخصی سلامت</span>
          <h1>بدنت را بهتر بشناس.</h1>
          <p>خواب، ریکاوری و فعالیت روزانه را در یک نمای ساده و هوشمند دنبال کن.</p>
        </div>

        <form onSubmit={submit} className="pn-login__form">
          <label htmlFor="user-name">برای شروع، نامت را وارد کن</label>
          <input
            id="user-name"
            autoComplete="name"
            autoFocus
            placeholder="مثلاً فرشاد"
            value={name}
            onChange={(event) => { setName(event.target.value); setError("") }}
          />

          {error && <p role="alert" className="pn-form-error">{error}</p>}

          <button type="submit" className="pn-primary-button">
            ورود به PulseNova
            <span aria-hidden="true">←</span>
          </button>
        </form>

        <small className="pn-login__note">نسخه آزمایشی؛ اطلاعات این نسخه روی همین دستگاه ذخیره می‌شود.</small>
      </section>
    </main>
  )
}

export default Login
