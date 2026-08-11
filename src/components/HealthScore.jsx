import healthData from "../data/healthData"


function HealthScore() {


  const sleepScore = healthData.sleep.quality

  const recoveryScore = healthData.recovery.score


  const trainingScore =
    healthData.training.strain > 0
    ? 80
    : 60


  const heartScore =
    healthData.heart.current <= 75
    ? 85
    : 70



  const totalScore = Math.round(
    (
      sleepScore +
      recoveryScore +
      trainingScore +
      heartScore
    ) / 4
  )



  const status = totalScore >= 80
    ? "آمادگی عالی"
    : totalScore >= 60
      ? "وضعیت مناسب"
      : "نیاز به توجه"



  const item = (icon,title,value)=> (

    <div
      style={{
        background:"#F7F9FB",
        padding:"18px",
        borderRadius:"15px",
        textAlign:"center"
      }}
    >

      <h3>
        {icon} {title}
      </h3>

      <p>
        {value}
      </p>

    </div>

  )



  return (

    <div
      dir="rtl"
      style={{
        background:"white",
        borderRadius:"20px",
        padding:"30px",
        marginTop:"25px",
        boxShadow:"0 8px 25px rgba(0,0,0,0.08)"
      }}
    >

      <h2>
        ⭐ امتیاز سلامت PulseNova
      </h2>


      <div
        style={{
          textAlign:"center",
          background:"#E8F7F3",
          padding:"25px",
          borderRadius:"18px",
          marginTop:"20px"
        }}
      >

        <h1
          style={{
            color:"#16A085",
            fontSize:"50px"
          }}
        >
          {totalScore}
        </h1>


        <p>
          از 100
        </p>


        <h3>
          {status}
        </h3>

      </div>




      <div
        style={{
          display:"grid",
          gridTemplateColumns:
          "repeat(auto-fit,minmax(160px,1fr))",
          gap:"15px",
          marginTop:"25px"
        }}
      >

        {item(
          "😴",
          "خواب",
          sleepScore
        )}


        {item(
          "💚",
          "ریکاوری",
          recoveryScore
        )}


        {item(
          "🏃",
          "تمرین",
          trainingScore
        )}


        {item(
          "❤️",
          "قلب",
          heartScore
        )}

      </div>


    </div>

  )

}


export default HealthScore
