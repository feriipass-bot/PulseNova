const menuSections = [
  {
    title: "سلامت و عملکرد",
    items: [
      {
        key: "recovery",
        label: "ریکاوری",
        description: "وضعیت آمادگی و بازیابی بدن",
        icon: "💚"
      },
      {
        key: "training",
        label: "تمرین",
        description: "برنامه‌ها و اطلاعات تمرینی",
        icon: "🏃"
      },
      {
        key: "heart",
        label: "ضربان قلب",
        description: "بررسی وضعیت و روند ضربان قلب",
        icon: "❤️"
      },
      {
        key: "activity",
        label: "فعالیت",
        description: "فعالیت‌های روزانه و میزان تحرک",
        icon: "⚡"
      },
      {
        key: "health",
        label: "وضعیت سلامت",
        description: "نمای کلی شاخص‌های سلامتی",
        icon: "🩺"
      }
    ]
  },
  {
    title: "هوشمندی و گزارش‌ها",
    items: [
      {
        key: "coach",
        label: "مربی هوشمند",
        description: "پیشنهادهای شخصی‌سازی‌شده هوش مصنوعی",
        icon: "🤖"
      },
      {
        key: "alerts",
        label: "هشدارهای هوشمند",
        description: "هشدارها و نکات مهم سلامتی",
        icon: "🔔"
      },
      {
        key: "report",
        label: "گزارش هفتگی",
        description: "مرور عملکرد و سلامت در هفته",
        icon: "📈"
      },
      {
        key: "history",
        label: "تاریخچه",
        description: "مشاهده اطلاعات و فعالیت‌های گذشته",
        icon: "📚"
      }
    ]
  },
  {
    title: "اهداف و دستاوردها",
    items: [
      {
        key: "goals",
        label: "اهداف",
        description: "تعریف و پیگیری هدف‌های شخصی",
        icon: "🎯"
      },
      {
        key: "achievements",
        label: "دستاوردها",
        description: "مدال‌ها و پیشرفت‌های ثبت‌شده",
        icon: "🏅"
      }
    ]
  },
  {
    title: "حساب و دستگاه",
    items: [
      {
        key: "device",
        label: "اتصال دستگاه",
        description: "اتصال ساعت یا دستبند هوشمند",
        icon: "⌚"
      },
      {
        key: "sync",
        label: "مرکز همگام‌سازی",
        description: "مدیریت همگام‌سازی اطلاعات",
        icon: "🔄"
      },
      {
        key: "user",
        label: "اطلاعات کاربر",
        description: "مشاهده و ویرایش اطلاعات شخصی",
        icon: "🧑"
      },
      {
        key: "settings",
        label: "تنظیمات",
        description: "تنظیمات برنامه و حساب کاربری",
        icon: "⚙️"
      },
      {
        key: "privacy",
        label: "حریم خصوصی",
        description: "نحوه استفاده و حذف داده‌های سلامت",
        icon: "🔒"
      }
    ]
  }
]


function MoreMenu({
  activePage,
  onNavigate
}) {

  return (
    <section
      dir="rtl"
      style={{
        width: "100%",
        maxWidth: "900px",
        margin: "0 auto",
        padding: "8px 0 24px"
      }}
    >
      <header
        style={{
          marginBottom: "24px"
        }}
      >
        <h2
          style={{
            margin: "0 0 8px",
            fontSize: "26px"
          }}
        >
          امکانات PulseNova
        </h2>

        <p
          style={{
            margin: "0",
            color: "#94a3b8",
            lineHeight: "1.8"
          }}
        >
          برای ورود به هر بخش، گزینه موردنظر را انتخاب کن.
        </p>
      </header>

      {menuSections.map((section) => (
        <div
          key={section.title}
          style={{
            marginBottom: "28px"
          }}
        >
          <h3
            style={{
              margin: "0 0 12px",
              fontSize: "16px",
              color: "#cbd5e1"
            }}
          >
            {section.title}
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "12px"
            }}
          >
            {section.items.map((item) => {

              const isActive =
                activePage === item.key

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onNavigate(item.key)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    width: "100%",
                    minHeight: "88px",
                    padding: "14px",
                    textAlign: "right",
                    color: "#f8fafc",
                    background: isActive
                      ? "rgba(34, 211, 238, 0.14)"
                      : "rgba(30, 41, 59, 0.75)",
                    border: isActive
                      ? "1px solid rgba(34, 211, 238, 0.7)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: "18px",
                    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
                    cursor: "pointer",
                    fontFamily: "inherit"
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      display: "grid",
                      placeItems: "center",
                      flexShrink: "0",
                      width: "46px",
                      height: "46px",
                      fontSize: "24px",
                      background: "rgba(255, 255, 255, 0.07)",
                      borderRadius: "14px"
                    }}
                  >
                    {item.icon}
                  </span>

                  <span>
                    <strong
                      style={{
                        display: "block",
                        marginBottom: "5px",
                        fontSize: "15px"
                      }}
                    >
                      {item.label}
                    </strong>

                    <span
                      style={{
                        display: "block",
                        color: "#94a3b8",
                        fontSize: "12px",
                        lineHeight: "1.6"
                      }}
                    >
                      {item.description}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </section>
  )
}


export default MoreMenu
