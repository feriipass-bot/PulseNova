import {
getConnectedDevice,
getLastSync
}
from "../utils/deviceHealth"



function DeviceStatus(){


const device=getConnectedDevice()

const sync=getLastSync()



return(

<div

dir="rtl"

style={{

background:"white",

padding:"25px",

borderRadius:"25px",

marginTop:"30px",

boxShadow:"0 10px 30px rgba(0,0,0,0.08)"

}}

>


<h2>
🔗 وضعیت اتصال
</h2>


<p>

{
device
?
`✅ ${device} متصل است`
:
"❌ هیچ دستگاهی متصل نیست"

}

</p>



{

sync &&

<p>

🕒 آخرین Sync:

{" "}

{sync}

</p>

}



</div>

)

}



export default DeviceStatus