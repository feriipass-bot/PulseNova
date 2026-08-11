import {getHealth} from "../utils/healthData"

function Recovery(){

  const health = getHealth()

  function recoveryStatus(){

    if(health.recovery >= 85){
      return "عالی"
    }

    if(health.recovery >= 70){
      return "خوب"
    }

    if(health.recovery >= 50){
      return "متوسط"
    }

    return "نیاز به استراحت"
  }

  function recoveryAdvice(){

    if(health.recovery >= 85){
      return "💚 بدن آماده تمرین نسبتاً سنگین است."
    }

    if(health.recovery >= 70){
      return "🟢 تمرین متوسط برای امروز مناسب است."
    }

    if(health.recovery >= 50){
      return "🟡 بهتر است شدت تمرین را کاهش دهید."
    }

    return "🔴 امروز روی استراحت، آب کافی و خواب بهتر تمرکز کنید."
  }

  function recoveryColor(){

    if(health.recovery >= 85){
      return "#16A085"
    }

    if(health.recovery >= 70){
      return "#22C55E"
    }

    if(health.recovery >= 50){
      return "#F59E0B"
    }

    return "#EF4444"
  }

  return(

    <div
      dir="rtl"
      style={{
        background:"white",
        padding:"25px",
        borderRadius:"25px",
        boxShadow:"0 10px 30px rgba(0,0,0,0.08)"
      }}
    >

      <h1>
        💚 تحلیل ریکاوری
      </h1>

      <div
        style={{
          ...card,
          textAlign:"center"
        }}
      >

        <h2>
          امتیاز ریکاوری
        </h2>

        <div
          style={{
            width:"150px",
            height:"150px",
            borderRadius:"50%",
            margin:"20px auto",
            display:"flex",
            alignItems:"center",
            justifyContent:"center",
            border:`14px solid ${recoveryColor()}`
          }}
        >

          <h1
            style={{
              margin:0,
              fontSize:"42px"
            }}
          >
            {health.recovery}%
          </h1>

        </div>

        <h2>
          {recoveryStatus()}
        </h2>

      </div>

      <div style={card}>

        <h2>
          ❤️ ضربان قلب
        </h2>

        <p>
          {health.heart} BPM
        </p>

      </div>

      <div style={card}>

        <h2>
          😴 کیفیت خواب
        </h2>

        <p>
          {health.sleep}%
        </p>

      </div>

      <div style={card}>

        <h2>
          ⚡ فعالیت امروز
        </h2>

        <p>
          {health.activity} قدم
        </p>

      </div>

      <div
        style={{
          ...card,
          background:"#E8F7F3"
        }}
      >

        <h2>
          🤖 پیشنهاد PulseNova
        </h2>

        <p>
          {recoveryAdvice()}
        </p>

      </div>

    </div>

  )

}

const card = {
  background:"#F4F7F9",
  padding:"20px",
  borderRadius:"20px",
  marginTop:"15px"
}

export default Recovery