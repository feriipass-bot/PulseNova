const navItems = [
  {
    key: "dashboard",
    label: "خانه",
    icon: "🏠"
  },
  {
    key: "summary",
    label: "خلاصه",
    icon: "📊"
  },
  {
    key: "sleep",
    label: "خواب",
    icon: "😴"
  },
  {
    key: "profile",
    label: "پروفایل",
    icon: "👤"
  },
  {
    key: "more",
    label: "بیشتر",
    icon: "☰"
  }
]


function BottomNav({
  activePage,
  onNavigate
}) {

  return (
    <nav
      dir="rtl"
      aria-label="منوی اصلی"
      style={{
        position: "fixed",
        right: "0",
        bottom: "0",
        left: "0",
        zIndex: "9999",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        gap: "4px",
        padding: "8px 8px calc(8px + env(safe-area-inset-bottom))",
        background: "#0f172a",
        borderTop: "1px solid rgba(255, 255, 255, 0.12)",
        boxShadow: "0 -8px 30px rgba(0, 0, 0, 0.3)"
      }}
    >
      {navItems.map((item) => {

        const isActive = activePage === item.key

        return (
          <button
            key={item.key}
            type="button"
            aria-label={item.label}
            aria-current={isActive ? "page" : undefined}
            onClick={() => onNavigate(item.key)}
            style={{
              position: "relative",
              zIndex: "10000",
              minWidth: "58px",
              padding: "8px 6px",
              border: "none",
              borderRadius: "14px",
              color: isActive ? "#22d3ee" : "#cbd5e1",
              background: isActive
                ? "rgba(34, 211, 238, 0.14)"
                : "transparent",
              cursor: "pointer",
              pointerEvents: "auto",
              fontFamily: "inherit"
            }}
          >
            <span
              aria-hidden="true"
              style={{
                display: "block",
                marginBottom: "3px",
                fontSize: "20px",
                pointerEvents: "none"
              }}
            >
              {item.icon}
            </span>

            <span
              style={{
                display: "block",
                fontSize: "11px",
                fontWeight: isActive ? "700" : "500",
                pointerEvents: "none"
              }}
            >
              {item.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}


export default BottomNav