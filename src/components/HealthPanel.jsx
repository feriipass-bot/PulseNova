import {useState} from "react"

import {
getHealth,
updateHealth
}
from "../utils/healthData"


import {
saveHistory
}
from "../utils/historyData"



function HealthPanel(){


const [data,setData]=useState(
getHealth()
)



function change(key,value){


const result =
updateHealth(
key,
value
)


setData(result)



saveHistory(result)



}




return(

<div

dir="rtl"

style={{

background:"white",

padding:"25px",

borderRadius:"25px",

marginTop:"30px",

boxShadow:
"0 10px 30px rgba(0,0,0,0.08)"

}}

>


<h2>
🩺 ثبت سلامت امروز
</h2>



<p>
❤️ ضربان قلب:
{" "}
{data.heart}
</p>


<button

onClick={()=>change(
"heart",
data.heart+1
)}

>

+ ضربان

</button>



<p>
😴 خواب:
{" "}
{data.sleep}%
</p>


<button

onClick={()=>change(
"sleep",
Math.min(data.sleep+1,100)
)}

>

+ خواب

</button>



<p>
💚 ریکاوری:
{" "}
{data.recovery}%
</p>


<button

onClick={()=>change(
"recovery",
Math.min(data.recovery+1,100)
)}

>

+ ریکاوری

</button>



<p>
⚡ فعالیت:
{" "}
{data.activity}
</p>


<button

onClick={()=>change(
"activity",
data.activity+500
)}

>

+ فعالیت

</button>



</div>

)

}


export default HealthPanel