import {useState} from "react"

import {
getUserProfile,
saveUserProfile
}
from "../utils/userData"



function ProfileForm(){


const old=getUserProfile()



const [name,setName]=useState(old.name)

const [age,setAge]=useState(old.age)

const [goal,setGoal]=useState(old.goal)



function save(){


saveUserProfile({

name,

age,

goal

})


alert("پروفایل ذخیره شد")


}




return(

<div
dir="rtl"
style={{

background:"white",

padding:"25px",

borderRadius:"25px"

}}
>


<h2>
👤 پروفایل PulseNova
</h2>


<input

value={name}

onChange={e=>setName(e.target.value)}

placeholder="نام"

style={input}

/>



<input

value={age}

onChange={e=>setAge(e.target.value)}

placeholder="سن"

style={input}

/>



<select

value={goal}

onChange={e=>setGoal(e.target.value)}

style={input}

>


<option>
هدف سلامت
</option>

<option>
کاهش وزن
</option>

<option>
افزایش انرژی
</option>

<option>
تناسب اندام
</option>

<option>
خواب بهتر
</option>


</select>



<button
onClick={save}
>

💾 ذخیره

</button>


</div>

)

}



const input={

display:"block",

width:"90%",

padding:"12px",

margin:"10px",

borderRadius:"10px",

border:"1px solid #ddd"

}


export default ProfileForm