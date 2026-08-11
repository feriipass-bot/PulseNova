import healthData from "../data/healthData"

function DailyInsight() {

  const sleep = healthData.sleep
  const recovery = healthData.recovery
  const training = healthData.training


  const insight = sleep.quality < 70
    ? ["کیفیت خواب شما پایین‌تر از حد ایده‌آل است.", "امشب روی خواب بهتر و زمان استراحت بیشتر تمرکز کنید."]
    : recovery.score < 60
      ? ["بدن شما هنوز به ریکاوری بیشتری نیاز دارد.", "تمرین سبک‌تر و استراحت بیشتر پیشنهاد می‌شود."]
      : recovery.score >= 75
        ? ["وضعیت ریکاوری شما خوب است.", "بدن شما آماده یک فعالیت مناسب است."]
        : ["وضعیت بدن شما در محدوده متوسط قرار دارد.", "تعادل بین تمرین و استراحت را حفظ کنید."]
  const [message, suggestion] = insight



  return (
    <div
      dir="rtl"
      style={{
        background:
          "linear-gradient(135deg,#16A085,#2563EB)",
        color:"white",
        borderRadius:"20px",
        padding:"30px",
        boxShadow:
        "0 10px 30px rgba(0,0,0,0.12)"
      }}
    >

      <h2>
        🤖 تحلیل هوشمند PulseNova
      </h2>


      <p style={{lineHeight:"2"}}>
        {message}
      </p>


      <div
        style={{
          background:"rgba(255,255,255,0.15)",
          borderRadius:"15px",
          padding:"20px",
          marginTop:"20px"
        }}
      >

        <h3>
          پیشنهاد امروز
        </h3>

        <p>
          {suggestion}
        </p>

      </div>



      <div
        style={{
          marginTop:"20px",
          background:"rgba(255,255,255,0.15)",
          borderRadius:"15px",
          padding:"20px"
        }}
      >

        <h3>
          خلاصه داده‌ها
        </h3>

        <p>
          😴 خواب: {sleep.quality}٪
        </p>

        <p>
          💚 ریکاوری: {recovery.score}٪
        </p>

        <p>
          🏃 تمرین: {training.strain}
        </p>

      </div>


    </div>
  )
}


export default DailyInsight
