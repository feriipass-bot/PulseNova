import DeviceStatus from "./DeviceStatus"
import healthData from "../data/healthData"
import { getHealth } from "../utils/healthData"
import { getUser } from "../utils/userStorage"

function getRecoveryMeta(score) {
  if (score >= 67) {
    return {
      label: "آمادگی بالا",
      message: "بدنت امروز برای فعالیت آماده است.",
      advice: "می‌توانی یک تمرین متوسط تا پرفشار انجام بدهی.",
      tone: "green",
    }
  }

  if (score >= 34) {
    return {
      label: "آمادگی متوسط",
      message: "امروز بهتر است متعادل پیش بروی.",
      advice: "تمرین سبک تا متوسط انتخاب مناسبی است.",
      tone: "yellow",
    }
  }

  return {
    label: "ریکاوری پایین",
    message: "بدنت امروز به استراحت بیشتری نیاز دارد.",
    advice: "فشار تمرین را کم کن و خواب و آب کافی را در اولویت بگذار.",
    tone: "red",
  }
}

function getSleepLabel(score) {
  if (score >= 85) return "خواب کافی"
  if (score >= 70) return "خواب قابل قبول"
  return "نیاز به خواب بیشتر"
}

function getStrainLabel(score) {
  if (score >= 18) return "فشار بسیار زیاد"
  if (score >= 14) return "فشار زیاد"
  if (score >= 10) return "فشار متعادل"
  return "فشار سبک"
}

function CoreScore({ title, englishTitle, value, max, label, tone }) {
  const progress = Math.min(100, (Number(value) / max) * 100)

  return (
    <article className={`pn-core-score pn-core-score--${tone}`}>
      <div className="pn-core-score__top">
        <div>
          <strong>{title}</strong>
          <small>{englishTitle}</small>
        </div>
        <span>{label}</span>
      </div>

      <div className="pn-core-score__value">
        <strong>{value}</strong>
        <small>از {max.toLocaleString("fa-IR")}</small>
      </div>

      <div className="pn-core-score__bar" aria-label={`${Math.round(progress)} درصد`}>
        <i style={{ width: `${progress}%` }} />
      </div>
    </article>
  )
}

function DailyMetric({ title, value, unit, tone }) {
  return (
    <article className={`pn-daily-metric pn-daily-metric--${tone}`}>
      <span aria-hidden="true" />
      <small>{title}</small>
      <strong>{value}</strong>
      <i>{unit}</i>
    </article>
  )
}

function Dashboard() {
  const health = getHealth()
  const user = getUser() || {}
  const recovery = health.score ?? health.recovery ?? 78
  const sleep = health.sleep ?? 0
  const strain = Number(Math.min(21, Math.max(0, (health.activity / 10000) * 16.8)).toFixed(1))
  const steps = health.activity ?? healthData.activity.steps
  const distance = ((steps * 0.75) / 1000).toLocaleString("fa-IR", { maximumFractionDigits: 1 })
  const recoveryMeta = getRecoveryMeta(recovery)
  const today = new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date())

  return (
    <div dir="rtl" className="pn-dashboard pn-dashboard--whoop">
      <header className="pn-mobile-today__header">
        <div>
          <span>{today}</span>
          <h1>سلام {user.name || "فرشاد"}</h1>
        </div>
        <span className="pn-demo-badge">داده آزمایشی</span>
      </header>

      <DeviceStatus />

      <section className={`pn-recovery-card pn-recovery-card--${recoveryMeta.tone}`}>
        <div className="pn-recovery-card__score" style={{ "--score": `${recovery * 3.6}deg` }}>
          <div>
            <strong>{recovery}</strong>
            <small>ریکاوری</small>
          </div>
        </div>

        <div className="pn-recovery-card__copy">
          <span>وضعیت امروز · Recovery</span>
          <strong>{recoveryMeta.label}</strong>
          <h2>{recoveryMeta.message}</h2>
          <p>{recoveryMeta.advice}</p>
        </div>
      </section>

      <section className="pn-whoop-core">
        <div className="pn-simple-section-title">
          <div>
            <span>در یک نگاه</span>
            <h2>خواب و فشار امروز</h2>
          </div>
          <small>همان مقیاس WHOOP، به زبان ساده</small>
        </div>

        <div className="pn-whoop-core__grid">
          <CoreScore
            title="خواب"
            englishTitle="Sleep Performance"
            value={sleep}
            max={100}
            label={getSleepLabel(sleep)}
            tone="sleep"
          />
          <CoreScore
            title="فشار روزانه"
            englishTitle="Day Strain"
            value={strain}
            max={21}
            label={getStrainLabel(strain)}
            tone="strain"
          />
        </div>
      </section>

      <section className="pn-daily-activity">
        <div className="pn-simple-section-title">
          <div>
            <span>حرکت و قلب</span>
            <h2>فعالیت امروز</h2>
          </div>
          <small>خلاصه ساده فعالیت روزانه</small>
        </div>

        <div className="pn-daily-activity__grid">
          <DailyMetric title="تعداد قدم‌ها" value={steps.toLocaleString("fa-IR")} unit="قدم" tone="steps" />
          <DailyMetric title="مسافت طی‌شده" value={distance} unit="کیلومتر" tone="distance" />
          <DailyMetric title="کالری مصرف‌شده" value={healthData.activity.calories.toLocaleString("fa-IR")} unit="کیلوکالری" tone="calories" />
          <DailyMetric title="میانگین ضربان قلب" value={healthData.heart.average.toLocaleString("fa-IR")} unit="ضربه در دقیقه" tone="heart" />
        </div>
      </section>

      <section className="pn-simple-advice">
        <span className="pn-simple-advice__icon" aria-hidden="true">✦</span>
        <div>
          <small>پیشنهاد ساده امروز</small>
          <h2>{recoveryMeta.advice}</h2>
          <p>امتیاز ریکاوری {recovery} و خواب {sleep}٪ نشان می‌دهد این سطح فعالیت برای امروز مناسب‌تر است.</p>
        </div>
      </section>

      <details className="pn-body-details">
        <summary>
          <span>
            <strong>جزئیات بدن</strong>
            <small>اعداد تخصصی Recovery</small>
          </span>
          <i aria-hidden="true">⌄</i>
        </summary>

        <div className="pn-body-details__list">
          <div>
            <span><strong>تغییرپذیری ضربان قلب</strong><small>HRV</small></span>
            <b>{healthData.recovery.hrv} <small>میلی‌ثانیه</small></b>
          </div>
          <div>
            <span><strong>ضربان قلب در استراحت</strong><small>Resting Heart Rate</small></span>
            <b>{healthData.recovery.restingHeartRate} <small>ضربه در دقیقه</small></b>
          </div>
          <div>
            <span><strong>نرخ تنفس هنگام خواب</strong><small>Respiratory Rate</small></span>
            <b>۱۴٫۲ <small>بار در دقیقه</small></b>
          </div>
          <div>
            <span><strong>اکسیژن خون</strong><small>Blood Oxygen</small></span>
            <b>۹۷٪</b>
          </div>
        </div>

        <p className="pn-body-details__help">این اعداد با محدوده معمول بدن خودت مقایسه می‌شوند؛ روند چندروزه از یک عدد تنها مهم‌تر است.</p>
      </details>
    </div>
  )
}

export default Dashboard
