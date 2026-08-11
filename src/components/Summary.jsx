import {getHealth} from "../utils/healthData"

import {
getConnectedDevice
}
from "../utils/deviceHealth"



function Summary(){


const health=getHealth()

const device=getConnectedDevice()



function status(){


if(health.score>=85){

return "🟢 وضعیت بدن عالی است"

}


if(health.score>=70){

return "🟡 وضعیت بدن خوب است"

}


return "🔴 نیاز به استراحت و ریکاوری بیشتر"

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
📊 خلاصه امروز
</h1>



<h2>
{status()}
</h2>



<div style={box}>

<h3>
🏆 امتیاز سلامت
</h3>

<h1>
{health.score}/100
</h1>

</div>



<div style={box}>

<h3>
❤️ قلب
</h3>

<p>
{health.heart} BPM
</p>

</div>



<div style={box}>

<h3>
😴 خواب
</h3>

<p>
{health.sleep}%
</p>

</div>



<div style={box}>

<h3>
💚 ریکاوری
</h3>

<p>
{health.recovery}%
</p>

</div>



<div style={box}>

<h3>
⚡ فعالیت
</h3>

<p>
{health.activity} قدم
</p>

</div>



<div style={box}>

<h3>
🔗 دستگاه
</h3>

<p>
{
device
?
device
:
"اتصال ندارد"
}
</p>

</div>



</div>

)

}




const box={

background:"#F4F7F9",

padding:"15px",

borderRadius:"18px",

marginTop:"15px"

}



export default Summary