import { useState } from "react"
import { saveUser } from "../utils/userStorage"


function Onboarding({ onComplete }) {

  const [goal, setGoal] = useState("")


  const goals = [
    {
      id:"sleep",
      title:"😴 بهبود خواب",
      desc:"تحلیل خواب و ساخت عادت بهتر"
    },
    {
      id:"performance",
      title:"🏃 افزایش عملکرد",
      desc:"تمرین بهتر و ریکاوری هوشمند"
    },
    {
      id:"health",
      title:"💚 سلامت عمومی",
      desc:"پیگیری وضعیت کلی بدن"
    }
  ]



  const handleContinue = () => {

    const userSettings = { goal, onboarded: true, onboardedAt: new Date().toISOString() }


    saveUser(userSettings)

    onComplete(goal)

  }



  return (

    <div
      dir="rtl"
      style={{
        minHeight:"100vh",
        background:"#F3F6F8",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        padding:"20px"
      }}
    >

      <div
        style={{
          background:"white",
          borderRadius:"22px",
          padding:"35px",
          maxWidth:"600px",
          width:"100%",
          textAlign:"center",
          boxShadow:"0 10px 30px rgba(0,0,0,0.08)"
        }}
      >

        <h1 style={{color:"#16A085"}}>
          خوش آمدید به PulseNova
        </h1>


        <p style={{color:"#6B7280"}}>
          هدف اصلی خود را انتخاب کنید.
        </p>



        <div
          style={{
            display:"grid",
            gap:"15px",
            marginTop:"30px"
          }}
        >

        {
          goals.map(item=>(

            <button
              key={item.id}
              onClick={()=>setGoal(item.id)}
              style={{
                background:
                goal===item.id
                ? "#E8F7F3"
                : "#F7F9FB",

                border:
                goal===item.id
                ? "2px solid #16A085"
                : "2px solid transparent",

                borderRadius:"16px",
                padding:"20px",
                cursor:"pointer",
                textAlign:"right"
              }}
            >

              <strong>
                {item.title}
              </strong>

              <p style={{marginBottom:0}}>
                {item.desc}
              </p>

            </button>

          ))
        }

        </div>



        <button
          disabled={!goal}
          onClick={handleContinue}
          style={{
            marginTop:"30px",
            background:goal
            ? "#16A085"
            : "#ccc",

            color:"white",
            border:"none",
            padding:"14px 35px",
            borderRadius:"12px",
            cursor:goal
            ? "pointer"
            : "not-allowed",
            fontSize:"17px"
          }}
        >
          ادامه
        </button>


      </div>

    </div>

  )
}


export default Onboarding
