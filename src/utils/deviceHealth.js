import {saveHealth} from "./healthData"

import {saveHistory} from "./historyData"


import {getGarminData}
from "../providers/garmin"


import {getWhoopData}
from "../providers/whoop"


import {getFitbitData}
from "../providers/fitbit"




export function getConnectedDevice(){


return (

localStorage.getItem(
"pulsenova_device"
)
||
""

)


}





export function connectDevice(name){


localStorage.setItem(

"pulsenova_device",

name

)


}





export function disconnectDevice(){


localStorage.removeItem(

"pulsenova_device"

)


}





function getProviderData(name){


if(name==="Garmin"){

return getGarminData()

}



if(name==="WHOOP"){

return getWhoopData()

}



if(name==="Fitbit"){

return getFitbitData()

}



return null


}





export function syncDevice(name){


const data =
getProviderData(name)



if(!data){

return null

}




const health={

heart:data.heart,

sleep:data.sleep,

recovery:data.recovery,

activity:data.activity

}





const saved =
saveHealth(health)



saveHistory(saved)




localStorage.setItem(

"pulsenova_last_sync",

new Date().toISOString()

)




return saved


}






export function getLastSync(){


const value =
localStorage.getItem(
"pulsenova_last_sync"
)



if(!value){

return ""

}



return new Date(value)
.toLocaleString("fa-IR")


}