import {getHealth} from "../utils/healthData"



function Sleep(){


const health=getHealth()



function sleepAdvice(){


if(health.sleep>=85){

return "🌙 خواب شما عالی است. همین برنامه را ادامه دهید."

}


if(health.sleep>=70){

return "😴 خواب شما خوب است، ولی می‌تواند بهتر شود."

}


return "⚠️ کیفیت خواب پایین است. روی زمان خواب منظم تمرکز کنید."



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
😴 تحلیل خواب
</h1>



<div style={card}>


<h2>
امتیاز خواب
</h2>


<h1>
{health.sleep}%
</h1>


</div>



<div style={card}>


<h2>
⏰ زمان خواب پیشنهادی
</h2>


<p>
۲۳:۰۰ تا ۷:۰۰
</p>


</div>




<div style={card}>


<h2>
📈 وضعیت
</h2>


<p>
{
health.sleep>=85
?
"عالی"
:
health.sleep>=70
?
"خوب"
:
"نیاز به بهبود"
}

</p>


</div>




<div style={card}>


<h2>
🤖 پیشنهاد PulseNova
</h2>


<p>
{sleepAdvice()}
</p>


</div>



</div>

)

}




const card={

background:"#F4F7F9",

padding:"20px",

borderRadius:"20px",

marginTop:"15px"

}



export default Sleep