import {getHealth} from "../utils/healthData"



function Training(){


const health=getHealth()



const load =
Math.min(
Math.round(health.activity / 100),
100
)



function trainingStatus(){


if(load>=80){

return "🔥 فشار تمرینی بالا"

}


if(load>=50){

return "🟢 تمرین مناسب"

}


return "🟡 نیاز به افزایش فعالیت"

}





function advice(){


if(health.recovery<60){

return "💚 امروز تمرین سبک و ریکاوری پیشنهاد می‌شود."

}


if(load>=80){

return "⚠️ شدت تمرین را کنترل کنید تا بدن خسته نشود."

}


return "🏃 تمرین متوسط برای امروز مناسب است."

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
🏃 تحلیل تمرین
</h1>




<div style={card}>


<h2>
⚡ Training Load
</h2>


<h1>
{load}
</h1>


<p>
از 100
</p>


</div>





<div style={card}>


<h2>
📈 وضعیت تمرین
</h2>


<p>
{trainingStatus()}
</p>


</div>





<div style={card}>


<h2>
❤️ آمادگی بدن
</h2>


<p>
ریکاوری:
{" "}
{health.recovery}%
</p>


</div>





<div style={card}>


<h2>
🤖 پیشنهاد PulseNova
</h2>


<p>
{advice()}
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



export default Training