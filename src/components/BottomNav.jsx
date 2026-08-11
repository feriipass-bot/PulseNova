const navItems = [
  { key: "dashboard", label: "خانه", icon: "⌂" },
  { key: "summary", label: "خلاصه", icon: "▦" },
  { key: "sleep", label: "خواب", icon: "☾" },
  { key: "profile", label: "پروفایل", icon: "◎" },
  { key: "more", label: "بیشتر", icon: "•••" },
]

function BottomNav({ activePage, onNavigate }) {
  return (
    <nav dir="rtl" aria-label="منوی اصلی" className="pn-bottom-nav">
      {navItems.map((item) => {
        const isActive = activePage === item.key

        return (
          <button
            key={item.key}
            type="button"
            aria-label={item.label}
            aria-current={isActive ? "page" : undefined}
            onClick={() => onNavigate(item.key)}
            className={`pn-bottom-nav__item ${isActive ? "is-active" : ""}`}
          >
            <span aria-hidden="true" className="pn-bottom-nav__icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

export default BottomNav
