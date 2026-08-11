import useDevice from "../hooks/useDevice"
import { getUser } from "../utils/userStorage"
import BrandMark from "./BrandMark"

function Header({ onLogout }) {
  const { device } = useDevice()
  const user = getUser() || {}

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
            <i className={`pn-status-dot ${device ? "is-online" : ""}`} />
            {device ? `${device.name.toUpperCase()} متصل` : "دستگاهی متصل نیست"}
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
