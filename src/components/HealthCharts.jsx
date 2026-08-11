import {useEffect,useState} from "react"

import {getHealth} from "../utils/healthData"



function HealthCharts(){


const [data,setData]=useState(
getHealth()
)



useEffect(()=>{


const timer=setInterval(()=>{

setData(
getHealth()
)

},500)



return()=>clearInterval(timer)


},[])




const charts=[


{
title:"❤️ ضربان قلب",
value:data.heart,
max:120
},


{
title:"😴 خواب",
value:data.sleep,
max:100
},


{
title:"💚 ریکاوری",
value:data.recovery,
max:100
},


{
title:"⚡ فعالیت",
value:
Math.min(
Math.round(data.activity/100),
100
),
max:100
}


]




return(

<div

dir="rtl"

style={{

marginTop:"30px",

display:"grid",

gridTemplateColumns:
"repeat(auto-fit,minmax(250px,1fr))",

gap:"20px"

}}

>


{

charts.map((item,index)=>(


<div

key={index}

style={card}

>


<h2>
{item.title}
</h2>



<div

style={{

height:"150px",

display:"flex",

alignItems:"flex-end",

justifyContent:"center"

}}

>


<div

style={{

width:"35px",

height:
`${Math.min(
(item.value/item.max)*100,
100
)}%`,

background:"#16A085",

borderRadius:"15px"

}}

>

</div>


</div>



<h1>

{item.value}

</h1>


<p>
وضعیت امروز
</p>


</div>


))


}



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



export default HealthCharts