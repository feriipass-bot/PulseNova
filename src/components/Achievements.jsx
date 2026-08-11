function Achievements(){


const items=[

"🏆 7 روز خواب منظم",

"🔥 10 تمرین کامل",

"💚 ریکاوری عالی",

"❤️ سلامت قلب پایدار"

]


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
🏅 دستاوردها
</h1>


{
items.map((item,index)=>(

<div
key={index}
style={{
background:"#E8F7F3",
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


export default Achievements