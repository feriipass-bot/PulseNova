import {getUserProfile} from "../utils/userData"

import {getHealth} from "../utils/healthData"

import {getConnectedDevice}
from "../utils/deviceHealth"



function AICoach(){


const user=getUserProfile()

const health=getHealth()

const device=getConnectedDevice()



function getAdvice(){


if(device==="WHOOP"){


if(health.recovery<70){

return "🟠 WHOOP: ریکاوری پایین است. امروز تمرین سنگین نکن و روی استراحت تمرکز کن."

}


return "🟠 WHOOP: ریکاوری خوب است. می‌توانی تمرین متوسط انجام دهی."

}




if(device==="Garmin"){


if(health.activity<5000){

return "⌚ Garmin: فعالیت امروز کم است. برای افزایش آمادگی یک پیاده‌روی پیشنهاد می‌شود."

}


return "⌚ Garmin: وضعیت تمرین خوب است. روند فعلی را ادامه بده."

}




if(device==="Fitbit"){


if(health.sleep<75){

return "🔵 Fitbit: کیفیت خواب پایین است. روی خواب منظم تمرکز کن."

}


return "🔵 Fitbit: خواب و فعالیت شما در وضعیت مناسبی است."

}



if(health.sleep<70){

return "😴 خواب شما نیاز به بهبود دارد."

}



if(health.recovery<70){

return "💚 بدن شما به ریکاوری بیشتری نیاز دارد."

}



return "🏆 وضعیت سلامت شما خوب است. همین روند را ادامه بده."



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
🤖 PulseNova AI Coach
</h1>



<p>
سلام {user.name || "کاربر"} 👋
</p>



<p>
دستگاه متصل:
{" "}
{device || "بدون اتصال"}
</p>



<h2>
پیشنهاد امروز:
</h2>


<p

style={{

fontSize:"20px"

}}

>

{getAdvice()}

</p>



<hr/>


<p>
🏆 امتیاز سلامت:
{" "}
{health.score}
</p>


<p>
🎯 هدف:
{" "}
{user.goal || "ثبت نشده"}
</p>



</div>

)


}


export default AICoach