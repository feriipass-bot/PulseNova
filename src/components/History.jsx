import {getHistory} from "../utils/historyData"


function History(){

  const data = getHistory()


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
        📚 تاریخچه سلامت
      </h1>


      {
        data.length === 0
        ?
        (
          <p>
            هنوز هیچ داده‌ای ثبت نشده
          </p>
        )
        :
        (
          data
          .slice()
          .reverse()
          .map((item,index)=>(

            <div
              key={index}
              style={{
                background:"#F4F7F9",
                padding:"18px",
                borderRadius:"18px",
                marginTop:"15px"
              }}
            >

              <h3>
                📅 {item.date}
              </h3>

              <p>
                ❤️ ضربان قلب: {item.heart} BPM
              </p>

              <p>
                😴 خواب: {item.sleep}%
              </p>

              <p>
                💚 ریکاوری: {item.recovery}%
              </p>

              <p>
                ⚡ فعالیت: {item.activity} قدم
              </p>

              {
                item.score !== undefined &&
                (
                  <p>
                    🏆 امتیاز سلامت: {item.score}/100
                  </p>
                )
              }

            </div>

          ))
        )
      }


    </div>

  )

}


export default History