import {getHistory} from "../utils/historyData"



function WeeklyReport(){


const history=getHistory()



const week =
history.slice(-7)



function average(key){


if(week.length===0){

return 0

}


const total =
week.reduce(

(sum,item)=>
sum + (item[key] || 0),

0

)


return Math.round(
total / week.length
)

}





const heart =
average("heart")


const sleep =
average("sleep")


const recovery =
average("recovery")



const activity =
week.reduce(

(sum,item)=>
sum + (item.activity || 0),

0

)





function reportStatus(){


if(recovery>=85 && sleep>=85){

return "🟢 هفته بسیار خوب"

}


if(recovery>=70){

return "🟡 هفته قابل قبول"

}


return "🔴 نیاز به بهبود"

}




function advice(){


if(sleep<70){

return "😴 روی کیفیت خواب تمرکز کن."

}


if(recovery<70){

return "💚 زمان بیشتری برای ریکاوری بدن بده."

}


if(activity<30000){

return "⚡ فعالیت هفتگی را بیشتر کن."

}


return "🏆 عملکرد بدن عالی است، ادامه بده."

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
📈 گزارش هفتگی
</h1>



<div style={card}>

<h2>
وضعیت کلی
</h2>

<h2>
{reportStatus()}
</h2>

</div>




<div style={card}>

<h2>
❤️ میانگین ضربان
</h2>

<h1>
{heart}
</h1>

<p>
BPM
</p>

</div>




<div style={card}>

<h2>
😴 میانگین خواب
</h2>

<h1>
{sleep}%
</h1>

</div>




<div style={card}>

<h2>
💚 میانگین ریکاوری
</h2>

<h1>
{recovery}%
</h1>

</div>




<div style={card}>

<h2>
⚡ فعالیت هفتگی
</h2>

<h1>
{activity}
</h1>

<p>
قدم
</p>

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



export default WeeklyReport