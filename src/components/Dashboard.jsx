import {useEffect,useState} from "react"

import HealthCharts from "./HealthCharts"
import HealthPanel from "./HealthPanel"
import DeviceStatus from "./DeviceStatus"

import {getHealth} from "../utils/healthData"



function Dashboard(){


const [health,setHealth]=useState(
getHealth()
)



useEffect(()=>{


const timer=setInterval(()=>{

setHealth(
getHealth()
)

},500)



return()=>clearInterval(timer)


},[])



return(

<div
dir="rtl"
style={{
width:"100%"
}}
>


<h1
style={{
marginBottom:"25px"
}}
>

سلام به PulseNova 👋

</h1>



<div

style={{

display:"grid",

gridTemplateColumns:
"repeat(auto-fit,minmax(220px,1fr))",

gap:"20px"

}}

>



<div style={card}>

<h2>
❤️ ضربان قلب
</h2>

<h1>
{health.heart}
</h1>

<p>
BPM
</p>

</div>




<div style={card}>

<h2>
😴 خواب
</h2>

<h1>
{health.sleep}%
</h1>

<p>
کیفیت خواب
</p>

</div>





<div style={card}>

<h2>
💚 ریکاوری
</h2>

<h1>
{health.recovery}%
</h1>

<p>
آمادگی بدن
</p>

</div>





<div style={card}>

<h2>
⚡ فعالیت
</h2>

<h1>
{health.activity}
</h1>

<p>
قدم امروز
</p>

</div>





<div style={card}>

<h2>
🏆 امتیاز سلامت
</h2>

<h1>
{health.score}
</h1>

<p>
از 100
</p>

</div>




</div>




<HealthCharts/>




<HealthPanel/>




<DeviceStatus/>




</div>

)

}




const card={

background:"white",

borderRadius:"25px",

padding:"25px",

boxShadow:
"0 10px 30px rgba(0,0,0,0.08)",

textAlign:"center"

}



export default Dashboard