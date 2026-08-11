import { useState } from "react"
import DeviceStatus from "./DeviceStatus"
import healthData from "../data/healthData"
import { getHealth } from "../utils/healthData"
import { getUser } from "../utils/userStorage"

const weeklyLoad = [38, 52, 46, 71, 63, 82, 58]
const weekDays = ["ش", "ی", "د", "س", "چ", "پ", "ج"]

function getReadinessMeta(score) {
  if (score >= 75) {
    return {
      label: "آمادگی بالا",
      title: "بدنت برای یک روز پربازده آماده است.",
      description: "خواب و سیگنال‌های قلبی در محدوده مناسب‌اند؛ تمرین متوسط تا پرفشار انتخاب خوبی است.",
      action: "هدف امروز: ۴۵ دقیقه فعالیت هوازی",
      tone: "high",
    }
  }

  if (score >= 50) {
    return {
      label: "آمادگی متعادل",
      title: "امروز تعادل بین حرکت و ریکاوری مهم است.",
      description: "تمرین سبک تا متوسط انجام بده و برای خواب منظم امشب زمان کافی کنار بگذار.",
      action: "هدف امروز: ۳۰ دقیقه فعالیت سبک",
      tone: "medium",
    }
  }

  return {
    label: "نیاز به ریکاوری",
    title: "امروز فشار را کمتر کن و به بدنت فرصت بده.",
    description: "نشانه‌های ریکاوری پایین‌تر از محدوده شخصی هستند؛ پیاده‌روی آرام و خواب بیشتر پیشنهاد می‌شود.",
    action: "هدف امروز: ریکاوری فعال و آب کافی",
    tone: "low",
  }
}

function MetricCard({ title, value, unit, detail, progress, tone }) {
  return (
    <article className={`pn-metric-card pn-metric-card--${tone}`}>
      <div className="pn-metric-card__top">
        <span>{title}</span>
        <i aria-hidden="true" />
      </div>
      <div className="pn-metric-card__value">
        <strong>{value}</strong>
        <small>{unit}</small>
      </div>
      <div className="pn-progress" aria-label={`${progress} درصد تکمیل`}>
        <span style={{ width: `${Math.min(progress, 100)}%` }} />
      </div>
      <p>{detail}</p>
    </article>
  )
}

function Dashboard() {
  const [health] = useState(getHealth)
  const user = getUser() || {}
  const readiness = health.score ?? health.recovery ?? 78
  const meta = getReadinessMeta(readiness)
  const strain = Math.min(21, Math.max(0, (health.activity / 10000) * 16.8)).toFixed(1)
  const today = new Intl.DateTimeFormat("fa-IR", { weekday: "long", day: "numeric", month: "long" }).format(new Date())

  return (
    <div dir="rtl" className="pn-dashboard">
      <div className="pn-dashboard__heading">
        <div>
          <span>{today}</span>
          <h1>صبح بخیر، {user.name || "فرشاد"}</h1>
        </div>
        <span className="pn-demo-badge">داده آزمایشی</span>
      </div>

      <section className={`pn-readiness pn-readiness--${meta.tone}`}>
        <div className="pn-readiness__copy">
          <span className="pn-readiness__label"><i /> وضعیت امروز · {meta.label}</span>
          <h2>{meta.title}</h2>
          <p>{meta.description}</p>
          <div className="pn-readiness__action">
            <span aria-hidden="true">↗</span>
            <strong>{meta.action}</strong>
          </div>
        </div>

        <div className="pn-readiness__score" style={{ "--score": `${readiness * 3.6}deg` }}>
          <div>
            <strong>{readiness}</strong>
            <small>از ۱۰۰</small>
          </div>
        </div>

        <div className="pn-readiness__drivers">
          <div><span>HRV</span><strong>{healthData.recovery.hrv} ms</strong><small className="is-positive">۸٪ بهتر</small></div>
          <div><span>ضربان استراحت</span><strong>{healthData.recovery.restingHeartRate} bpm</strong><small className="is-positive">۲ کمتر</small></div>
          <div><span>خواب اخیر</span><strong>{health.sleep}%</strong><small>نزدیک هدف</small></div>
        </div>
      </section>

      <section className="pn-dashboard__section">
        <div className="pn-section-title">
          <div><span>نمای سریع</span><h2>سه شاخص مهم امروز</h2></div>
          <small>در مقایسه با خط پایه شخصی</small>
        </div>

        <div className="pn-metrics-grid">
          <MetricCard title="خواب" value={health.sleep} unit="امتیاز" detail={`${healthData.sleep.duration} · خواب عمیق ${healthData.sleep.deepSleep}٪`} progress={health.sleep} tone="sleep" />
          <MetricCard title="فشار روزانه" value={strain} unit="از ۲۱" detail="محدوده پیشنهادی امروز: ۱۰ تا ۱۴" progress={(Number(strain) / 21) * 100} tone="strain" />
          <MetricCard title="فعالیت" value={health.activity.toLocaleString("fa-IR")} unit="قدم" detail={`${healthData.activity.activeMinutes} دقیقه فعال · ${healthData.activity.calories} کالری`} progress={(health.activity / 10000) * 100} tone="activity" />
        </div>
      </section>

      <div className="pn-dashboard__split">
        <section className="pn-panel pn-weekly-load">
          <div className="pn-section-title pn-section-title--compact">
            <div><span>روند هفتگی</span><h2>بار قلبی و فعالیت</h2></div>
            <strong className="pn-trend-up">+۱۲٪</strong>
          </div>
          <div className="pn-chart" aria-label="نمودار فعالیت هفتگی">
            {weeklyLoad.map((value, index) => (
              <div key={weekDays[index]} className="pn-chart__column">
                <span className="pn-chart__value">{value}</span>
                <i style={{ height: `${value}%` }} className={index === 5 ? "is-peak" : ""} />
                <small>{weekDays[index]}</small>
              </div>
            ))}
          </div>
          <p className="pn-panel__caption">این هفته در محدوده سازنده‌ای بوده‌ای؛ فردا فشار متوسط را حفظ کن.</p>
        </section>

        <section className="pn-panel pn-vitals">
          <div className="pn-section-title pn-section-title--compact">
            <div><span>سیگنال‌های بدن</span><h2>آخرین اندازه‌گیری شبانه</h2></div>
          </div>
          <div className="pn-vitals__list">
            <div><span>HRV</span><strong>{healthData.recovery.hrv} <small>ms</small></strong><i className="is-good">عادی</i></div>
            <div><span>ضربان استراحت</span><strong>{healthData.recovery.restingHeartRate} <small>bpm</small></strong><i className="is-good">بهتر</i></div>
            <div><span>نرخ تنفس</span><strong>۱۴٫۲ <small>/min</small></strong><i>پایدار</i></div>
            <div><span>اکسیژن خون</span><strong>۹۷ <small>٪</small></strong><i className="is-good">مناسب</i></div>
          </div>
        </section>
      </div>

      <section className="pn-coach-card">
        <div className="pn-coach-card__icon" aria-hidden="true">✦</div>
        <div>
          <span>پیشنهاد PulseNova</span>
          <h2>تمرین را قبل از ساعت ۷ عصر انجام بده.</h2>
          <p>با توجه به خواب خوب و HRV بالاتر از میانگین، امروز زمان مناسبی برای تمرین است؛ پایان زودتر تمرین به خواب امشب کمک می‌کند.</p>
        </div>
        <span className="pn-coach-card__tag">اقدام امروز</span>
      </section>

      <DeviceStatus />
    </div>
  )
}

export default Dashboard
