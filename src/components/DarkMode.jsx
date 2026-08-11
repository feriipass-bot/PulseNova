function DarkMode({dark,setDark}){


return(

<button

onClick={()=>setDark(!dark)}

style={{
padding:"12px",
borderRadius:"12px",
border:"none",
cursor:"pointer"
}}

>

{
dark
?
"☀️ حالت روشن"
:
"🌙 حالت تاریک"
}

</button>

)

}


export default DarkMode