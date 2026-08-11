import {calculateScore} from "./scoreCalculator"



export function saveHealth(data){


const updated={

...data,

score:calculateScore(data)

}



localStorage.setItem(

"pulsenova_health",

JSON.stringify(updated)

)


return updated

}





export function getHealth(){


const data =
localStorage.getItem(
"pulsenova_health"
)



if(data){

return JSON.parse(data)

}



const defaultData={

heart:72,

sleep:86,

recovery:78,

activity:6400

}



return saveHealth(defaultData)


}





export function updateHealth(key,value){


const old=getHealth()



const updated={

...old,

[key]:value

}



return saveHealth(updated)


}