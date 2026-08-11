import {getHealth} from "../utils/healthStorage"


function HealthStatus(){

const data=getHealth()


return(

<div
dir="rtl"
style={{
background:"white",
padding:"30px",
borderRadius:"20px"
}}
>


<h1>
📊 وضعیت سلامت
</h1>


<p>
😴 خواب:
{data.sleep}%
</p>


<p>
💚 ریکاوری:
{data.recovery}%
</p>


<p>
⚡ فعالیت:
{data.activity}%
</p>


<p>
❤️ قلب:
{data.heart}%
</p>


</div>

)

}


export default HealthStatus