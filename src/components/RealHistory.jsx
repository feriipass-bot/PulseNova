import {getHistory} from "../utils/historyData"


function RealHistory(){


const data=getHistory()



return(

<div

dir="rtl"

style={{

background:"white",

padding:"25px",

borderRadius:"25px",

marginTop:"30px"

}}

>


<h2>
📚 تاریخچه سلامت
</h2>



{

data.length===0

?

<p>
هنوز داده‌ای ثبت نشده
</p>


:


data.map((item,index)=>(


<div

key={index}

style={{

padding:"15px",

marginTop:"10px",

background:"#F4F7F9",

borderRadius:"15px"

}}

>


<h3>
{item.date}
</h3>


<p>
❤️ قلب: {item.heart}
</p>


<p>
😴 خواب: {item.sleep}%
</p>


<p>
💚 ریکاوری: {item.recovery}%
</p>


<p>
⚡ فعالیت: {item.activity}
</p>


</div>


))


}



</div>

)

}


export default RealHistory