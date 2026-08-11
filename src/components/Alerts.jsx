import healthData from "../data/healthData"


function Alerts() {


  const alerts = []


  if (healthData.sleep.quality < 70) {

    alerts.push({
      icon:"😴",
      title:"خواب نیاز به توجه دارد",
      text:"کیفیت خواب امروز پایین‌تر از حد معمول است."
    })

  }



  if (healthData.recovery.score < 60) {

    alerts.push({
      icon:"💚",
      title:"ریکاوری پایین",
      text:"امروز تمرین سبک‌تر پیشنهاد می‌شود."
    })

  }



  if (healthData.recovery.restingHeartRate > 80) {

    alerts.push({
      icon:"❤️",
      title:"ضربان استراحت بالا",
      text:"وضعیت ضربان قلب را بررسی کنید."
    })

  }



  if(alerts.length === 0){

    alerts.push({

      icon:"✅",

      title:"وضعیت خوب است",

      text:"در حال حاضر هشدار مهمی وجود ندارد."

    })

  }




  return (

    <div
      dir="rtl"
      style={{
        background:"white",
        borderRadius:"20px",
        padding:"25px",
        marginTop:"25px",
        boxShadow:"0 8px 25px rgba(0,0,0,0.08)"
      }}
    >

      <h2>
        🔔 هشدارها
      </h2>


      {
        alerts.map((item,index)=>(

          <div
            key={index}
            style={{
              background:"#F7F9FB",
              borderRadius:"15px",
              padding:"18px",
              marginTop:"15px"
            }}
          >

            <h3>
              {item.icon} {item.title}
            </h3>


            <p style={{color:"#6B7280"}}>
              {item.text}
            </p>


          </div>

        ))
      }


    </div>

  )

}


export default Alerts