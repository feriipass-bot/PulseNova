import {useState} from "react"

import {
getUserProfile,
saveUserProfile
}
from "../utils/userData"

import {
getHealth
}
from "../utils/healthData"



function Goals(){


const user=getUserProfile()

const health=getHealth()



const [goal,setGoal]=useState(
user.goal || ""
)



function save(){


saveUserProfile({

...user,

goal

})


alert("هدف ذخیره شد")


}





function progress(){


if(goal==="خواب بهتر"){

return health.sleep

}


if(goal==="افزایش انرژی"){

return health.recovery

}


if(goal==="تناسب اندام"){

return Math.min(
Math.round(health.activity/100),
100
)

}


if(goal==="کاهش وزن"){

return Math.min(
Math.round(
(health.activity/100)*0.7 +
health.sleep*0.3
),
100
)

}


return 0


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
🎯 اهداف سلامت
</h1>



<h3>
انتخاب هدف
</h3>



<select

value={goal}

onChange={
e=>setGoal(e.target.value)
}

style={input}

>


<option value="">
انتخاب کنید
</option>


<option>
کاهش وزن
</option>


<option>
خواب بهتر
</option>


<option>
تناسب اندام
</option>


<option>
افزایش انرژی
</option>


</select>




<button

onClick={save}

>

💾 ذخیره هدف

</button>





<div style={card}>


<h2>
📈 پیشرفت
</h2>


<h1>
{progress()}%
</h1>


<div

style={{

height:"15px",

background:"#ddd",

borderRadius:"20px"

}}

>


<div

style={{

height:"100%",

width:`${progress()}%`,

background:"#16A085",

borderRadius:"20px"

}}

>


</div>


</div>


</div>





<div

style={{

...card,

background:"#E8F7F3"

}}

>


<h2>
🤖 پیشنهاد PulseNova
</h2>


<p>

{
progress()>=80
?
"🏆 عالی پیش می‌روی، همین روند را ادامه بده."
:
"💪 هر روز کمی پیشرفت کن، بدن به مرور بهتر می‌شود."
}

</p>


</div>



</div>

)

}



const input={

width:"90%",

padding:"12px",

borderRadius:"10px",

margin:"10px",

border:"1px solid #ddd"

}



const card={

background:"#F4F7F9",

padding:"20px",

borderRadius:"20px",

marginTop:"20px"

}



export default Goals