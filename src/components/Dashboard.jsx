import { useEffect, useState } from "react"
import DeviceStatus from "./DeviceStatus"
import healthData from "../data/healthData"
import { getHealth } from "../utils/healthData"
import { getUser } from "../utils/userStorage"
import { getWhoopData, getWhoopStatus } from "../services/integrations"

function getRecoveryMeta(score) {
  if (!Number.isFinite(score)) {
    return {
      label: "اطلاعات ناکافی",
      message: "هنوز امتیاز ریکاوری تازه‌ای دریافت نشده است.",
      advice: "کمی بعد دوباره اطلاعات ووپ را دریافت کن.",
      tone: "yellow",
    }
  }
  if (score >= 67) return { label: "آمادگی بالا", message: "بدنت امروز برای فعالیت آماده است.", advice: "می‌توانی یک تمرین متوسط تا پرفشار انجام بدهی.", tone: "green" }
  if (score >= 34) return { label: "آمادگی متوسط", message: "امروز بهتر است متعادل پیش بروی.", advice: "تمرین سبک تا متوسط انتخاب مناسبی است.", tone: "yellow" }
  return { label: "ریکاوری پایین", message: "بدنت امروز به استراحت بیشتری نیاز دارد.", advice: "فشار تمرین را کم کن و خواب و آب کافی را در اولویت بگذار.", tone: "red" }
}

function getSleepLabel(score) {
  if (!Number.isFinite(score)) return "اطلاعات ناکافی"
  if (score >= 85) return "خواب کافی"
  if (score >= 70) return "خواب قابل قبول"
  return "نیاز به خواب بیشتر"
}

function getStrainLabel(score) {
  if (!Number.isFinite(score)) return "اطلاعات ناکافی"
  if (score >= 18) return "فشار بسیار زیاد"
  if (score >= 14) return "فشار زیاد"
  if (score >= 10) return "فشار متعادل"
  return "فشار سبک"
}

function fa(value, digits = 0) {
  if (!Number.isFinite(value)) return "—"
  return value.toLocaleString("fa-IR", { minimumFractionDigits: digits, maximumFractionDigits: digits })
}

function CoreScore({ title, englishTitle, value, max, label, tone }) {
  const numeric = Number(value)
  const progress = Number.isFinite(numeric) ? Math.min(100, Math.max(0, (numeric / max) * 100)) : 0
  return (
    <article className={`pn-core-score pn-core-score--${tone}`}>
      <div className="pn-core-score__top"><div><strong>{title}</strong><small>{englishTitle}</small></div><span>{label}</span></div>
      <div className="pn-core-score__value"><strong>{Number.isFinite(numeric) ? fa(numeric, title === "فشار روزانه" ? 1 : 0) : "—"}</strong><small>از {max.toLocaleString("fa-IR")}</small></div>
      <div className="pn-core-score__bar" aria-label={`${Math.round(progress)} درصد`}><i style={{ width: `${progress}%` }} /></div>
    </article>
  )
}

function DailyMetric({ title, value, unit, tone }) {
  return <article className={`pn-daily-metric pn-daily-metric--${tone}`}><span aria-hidden="true" /><small>{title}</small><strong>{value}</strong><i>{unit}</i></article>
}

function Detail({ title, english, value, unit }) {
  return <div><span><strong>{title}</strong><small>{english}</small></span><b>{value} {unit && <small>{unit}</small>}</b></div>
}

function Dashboard() {
  const demoHealth = getHealth()
  const user = getUser() || {}
  const [status, setStatus] = useState({ configured: true, connected: false })
  const [liveData, setLiveData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [dataError, setDataError] = useState("")

  useEffect(() => {
    let active = true
    async function load() {
      try {
        const nextStatus = await getWhoopStatus()
        if (!active) return
        setStatus(nextStatus)
        if (nextStatus.connected) {
          try {
            const data = await getWhoopData()
            if (active) setLiveData(data)
          } catch (error) {
            if (active) setDataError(error.message)
          }
        }
      } catch (error) {
        if (active) setDataError(error.message)
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [])

  const isLive = Boolean(status.connected && liveData)
  const demoRecovery = demoHealth.score ?? demoHealth.recovery ?? 78
  const demoSleep = demoHealth.sleep ?? 0
  const demoSteps = demoHealth.activity ?? healthData.activity.steps
  const recovery = isLive ? liveData.recovery.score : demoRecovery
  const sleep = isLive ? liveData.sleep.performancePercentage : demoSleep
  const strain = isLive ? liveData.cycle.strain : Number(Math.min(21, Math.max(0, (demoSteps / 10000) * 16.8)).toFixed(1))
  const steps = isLive ? null : demoSteps
  const distance = isLive ? liveData.activity.workoutDistanceKm : (demoSteps * 0.75) / 1000
  const calories = isLive ? liveData.cycle.caloriesKcal : healthData.activity.calories
  const averageHeartRate = isLive ? liveData.cycle.averageHeartRate : healthData.heart.average
  const recoveryMeta = getRecoveryMeta(recovery)
  const today = new Intl.DateTimeFormat("fa-IR", { weekday: "long", day: "numeric", month: "long" }).format(new Date())

  return (
    <div dir="rtl" className="pn-dashboard pn-dashboard--whoop">
      <header className="pn-mobile-today__header">
        <div><span>{today}</span><h1>سلام {user.name || "دوست من"}</h1></div>
        <span className={`pn-demo-badge ${isLive ? "is-live" : ""}`}>{loading ? "در حال دریافت" : isLive ? "داده واقعی WHOOP" : "داده آزمایشی"}</span>
      </header>

      <DeviceStatus status={status} loading={loading} lastSync={liveData?.syncedAt} />
      {dataError && <p className="pn-dashboard-notice">{dataError}؛ فعلاً داده‌های آزمایشی نمایش داده می‌شوند.</p>}

      <section className={`pn-recovery-card pn-recovery-card--${recoveryMeta.tone}`}>
        <div className="pn-recovery-card__score" style={{ "--score": `${(Number.isFinite(recovery) ? recovery : 0) * 3.6}deg` }}><div><strong>{fa(recovery)}</strong><small>ریکاوری</small></div></div>
        <div className="pn-recovery-card__copy"><span>وضعیت امروز · Recovery</span><strong>{recoveryMeta.label}</strong><h2>{recoveryMeta.message}</h2><p>{recoveryMeta.advice}</p></div>
      </section>

      <section className="pn-whoop-core">
        <div className="pn-simple-section-title"><div><span>در یک نگاه</span><h2>خواب و فشار امروز</h2></div><small>همان مقیاس WHOOP، به زبان ساده</small></div>
        <div className="pn-whoop-core__grid">
          <CoreScore title="خواب" englishTitle="Sleep Performance" value={sleep} max={100} label={getSleepLabel(sleep)} tone="sleep" />
          <CoreScore title="فشار روزانه" englishTitle="Day Strain" value={strain} max={21} label={getStrainLabel(strain)} tone="strain" />
        </div>
      </section>

      <section className="pn-daily-activity">
        <div className="pn-simple-section-title"><div><span>حرکت و قلب</span><h2>فعالیت امروز</h2></div><small>{isLive ? "مقادیر قابل دریافت از WHOOP" : "خلاصه آزمایشی فعالیت روزانه"}</small></div>
        <div className="pn-daily-activity__grid">
          <DailyMetric title="تعداد قدم‌ها" value={fa(steps)} unit={isLive ? "API عمومی ووپ ارائه نمی‌کند" : "قدم"} tone="steps" />
          <DailyMetric title={isLive ? "مسافت تمرین‌ها" : "مسافت طی‌شده"} value={fa(distance, 1)} unit="کیلومتر" tone="distance" />
          <DailyMetric title="کالری مصرف‌شده" value={fa(calories)} unit="کیلوکالری" tone="calories" />
          <DailyMetric title="میانگین ضربان قلب" value={fa(averageHeartRate)} unit="ضربه در دقیقه" tone="heart" />
        </div>
      </section>

      <section className="pn-simple-advice"><span className="pn-simple-advice__icon" aria-hidden="true">✦</span><div><small>پیشنهاد ساده امروز</small><h2>{recoveryMeta.advice}</h2><p>{isLive ? `این پیشنهاد بر اساس ریکاوری ${fa(recovery)} و خواب ${fa(sleep)}٪ ووپ ساخته شده است.` : "پس از اتصال WHOOP، پیشنهادها با داده واقعی بدن شما به‌روز می‌شوند."}</p></div></section>

      <details className="pn-body-details">
        <summary><span><strong>جزئیات بدن</strong><small>اعداد تخصصی Recovery</small></span><i aria-hidden="true">⌄</i></summary>
        <div className="pn-body-details__list">
          <Detail title="تغییرپذیری ضربان قلب" english="HRV" value={fa(isLive ? liveData.recovery.hrvMs : healthData.recovery.hrv, isLive ? 1 : 0)} unit="میلی‌ثانیه" />
          <Detail title="ضربان قلب در استراحت" english="Resting Heart Rate" value={fa(isLive ? liveData.recovery.restingHeartRate : healthData.recovery.restingHeartRate)} unit="ضربه در دقیقه" />
          <Detail title="نرخ تنفس هنگام خواب" english="Respiratory Rate" value={fa(isLive ? liveData.sleep.respiratoryRate : 14.2, 1)} unit="بار در دقیقه" />
          <Detail title="اکسیژن خون" english="Blood Oxygen" value={`${fa(isLive ? liveData.recovery.spo2Percentage : 97, isLive ? 1 : 0)}٪`} />
        </div>
        <p className="pn-body-details__help">این اعداد با محدوده معمول بدن خودت مقایسه می‌شوند؛ روند چندروزه از یک عدد تنها مهم‌تر است.</p>
      </details>
    </div>
  )
}

export default Dashboard
