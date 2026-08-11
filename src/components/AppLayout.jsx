import Header from "./Header"

function AppLayout({ children, onLogout }) {
  return (
    <div dir="rtl" className="pn-app-shell">
      <div className="pn-app-shell__glow pn-app-shell__glow--one" />
      <div className="pn-app-shell__glow pn-app-shell__glow--two" />

      <div className="pn-app-shell__content">
        <Header onLogout={onLogout} />
        <div>{children}</div>
      </div>
    </div>
  )
}

export default AppLayout
