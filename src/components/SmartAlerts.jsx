import healthData from "../data/healthData"


function SmartAlerts(){

const alerts=[]


if(healthData.sleep.quality < 70){

alerts.push("😴 کیفیت خواب پایین است. خواب منظم‌تر پیشنهاد می‌شود.")

}


if(healthData.recovery.score < 60){

alerts.push("💚 ریکاوری پایین است. امروز فشار تمرین را کم کنید.")

}


if(healthData.heart.current > 90){

alerts.push("❤️ ضربان قلب بالا است. وضعیت بدن را بررسی کنید.")

}


if(alerts.length===0){

alerts.push("✅ وضعیت بدن عالی است. ادامه دهید.")

}



return(

<div
dir="rtl"
style={{
background:"white",
padding:"30px",
borderRadius:"20px",
boxShadow:"0 8px 25px rgba(0,0,0,0.08)"
}}
>

<h1>
🔔 هشدارهای هوشمند
</h1>


{
alerts.map((item,index)=>(

<div
key={index}
style={{
background:"#F7F9FB",
padding:"20px",
borderRadius:"15px",
marginTop:"15px"
}}
>

{item}

</div>

))
}


</div>

)

}


export default SmartAlerts