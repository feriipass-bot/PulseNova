import {getHealth} from "../utils/healthData"


function HeartRate(){

  const health = getHealth()


  function heartStatus(){

    if(health.heart < 60){
      return "🟡 ضربان پایین"
    }

    if(health.heart <= 80){
      return "🟢 محدوده مناسب"
    }

    if(health.heart <= 100){
      return "🟠 کمی بالا"
    }

    return "🔴 ضربان بالا"
  }


  function heartAdvice(){

    if(health.heart < 60){
      return "ضربان قلب پایین است. اگر علائم غیرعادی دارید، وضعیت را بررسی کنید."
    }

    if(health.heart <= 80){
      return "ضربان قلب در محدوده مناسب قرار دارد."
    }

    if(health.heart <= 100){
      return "استراحت، آب کافی و کاهش فشار تمرین می‌تواند کمک کند."
    }

    return "اگر این مقدار در حالت استراحت باقی می‌ماند، بهتر است جدی‌تر بررسی شود."
  }


  function heartColor(){

    if(health.heart < 60){
      return "#F59E0B"
    }

    if(health.heart <= 80){
      return "#16A085"
    }

    if(health.heart <= 100){
      return "#F97316"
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
        ❤️ تحلیل ضربان قلب
      </h1>


      <div
        style={{
          ...card,
          textAlign:"center"
        }}
      >

        <h2>
          ضربان فعلی
        </h2>

        <div
          style={{
            width:"150px",
            height:"150px",
            borderRadius:"50%",
            margin:"20px auto",
            display:"flex",
            flexDirection:"column",
            alignItems:"center",
            justifyContent:"center",
            border:`14px solid ${heartColor()}`
          }}
        >

          <h1
            style={{
              margin:0,
              fontSize:"42px"
            }}
          >
            {health.heart}
          </h1>

          <span>
            BPM
          </span>

        </div>

      </div>


      <div style={card}>

        <h2>
          📊 وضعیت
        </h2>

        <p>
          {heartStatus()}
        </p>

      </div>


      <div style={card}>

        <h2>
          💚 ریکاوری
        </h2>

        <p>
          {health.recovery}%
        </p>

      </div>


      <div style={card}>

        <h2>
          😴 خواب
        </h2>

        <p>
          {health.sleep}%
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
          {heartAdvice()}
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


export default HeartRate