import { useEffect, useState } from "react"
import { getUser } from "../utils/userStorage"
import { getWhoopStatus } from "../services/integrations"
import BrandMark from "./BrandMark"

function Header({ onLogout }) {
  const [connected, setConnected] = useState(false)
  const user = getUser() || {}

  useEffect(() => {
    const update = (event) => setConnected(Boolean(event.detail?.connected))
    getWhoopStatus().then((status) => setConnected(Boolean(status.connected))).catch(() => {})
    window.addEventListener("pulsenova:whoop", update)
    return () => window.removeEventListener("pulsenova:whoop", update)
  }, [])

  return (
    <header dir="rtl" className="pn-header">
      <BrandMark size={46} withName />

      <div className="pn-header__account">
        <span className="pn-header__avatar" aria-hidden="true">
          {(user.name || "P").slice(0, 1).toUpperCase()}
        </span>

        <span className="pn-header__user">
          <strong>{user.name || "کاربر PulseNova"}</strong>
          <small>
            <i className={`pn-status-dot ${connected ? "is-online" : ""}`} />
            {connected ? "WHOOP متصل" : "دستگاهی متصل نیست"}
          </small>
        </span>

        <button type="button" onClick={onLogout} className="pn-logout">
          خروج
        </button>
      </div>
    </header>
  )
}

export default Header
