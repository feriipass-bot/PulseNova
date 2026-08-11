import healthData from "../data/healthData"


function TodayOverview() {


  const sleep = healthData.sleep
  const recovery = healthData.recovery
  const heart = healthData.heart
  const training = healthData.training



  let status = "متعادل"

  if(recovery.score >= 75 && sleep.quality >= 80){

    status = "آماده فعالیت"

  }

  else if(recovery.score < 60){

    status = "نیاز به استراحت"

  }



  const card = {
    background:"#F7F9FB",
    borderRadius:"16px",
    padding:"20px",
    textAlign:"center"
  }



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
        📊 وضعیت امروز
      </h2>


      <p style={{color:"#6B7280"}}>
        خلاصه وضعیت بدن شما در یک نگاه
      </p>



      <div
        style={{
          display:"grid",
          gridTemplateColumns:
          "repeat(auto-fit,minmax(160px,1fr))",
          gap:"15px",
          marginTop:"25px"
        }}
      >


        <div style={card}>
          😴
          <h3>خواب</h3>
          <p>
            {sleep.quality}٪
          </p>
        </div>



        <div style={card}>
          💚
          <h3>ریکاوری</h3>
          <p>
            {recovery.score}٪
          </p>
        </div>



        <div style={card}>
          ❤️
          <h3>قلب</h3>
          <p>
            {heart.current} BPM
          </p>
        </div>



        <div style={card}>
          🏃
          <h3>تمرین</h3>
          <p>
            {training.strain}
          </p>
        </div>


      </div>



      <div
        style={{
          marginTop:"25px",
          background:"#E8F7F3",
          padding:"20px",
          borderRadius:"15px",
          textAlign:"center"
        }}
      >

        <h3>
          وضعیت کلی
        </h3>

        <p>
          {status}
        </p>

      </div>



    </div>

  )

}


export default TodayOverview