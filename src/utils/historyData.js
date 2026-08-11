export function saveHistory(data){


const old =
JSON.parse(
localStorage.getItem("pulsenova_history")
)
||
[]



const today =
new Date().toLocaleDateString("fa-IR")



const newItem={

date:today,

heart:data.heart,

sleep:data.sleep,

recovery:data.recovery,

activity:data.activity,

score:data.score

}



const exists =
old.findIndex(
item=>item.date===today
)



let updated



if(exists !== -1){


updated=[...old]


updated[exists]=newItem


}
else{


updated=[

...old,

newItem

]


}



localStorage.setItem(

"pulsenova_history",

JSON.stringify(updated)

)


}




export function getHistory(){


const data =
localStorage.getItem(
"pulsenova_history"
)



return data
?
JSON.parse(data)
:
[]


}