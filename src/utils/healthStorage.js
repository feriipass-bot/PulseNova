export function saveHealth(data){

localStorage.setItem(
"health_data",
JSON.stringify(data)
)

}



export function getHealth(){

const data =
localStorage.getItem(
"health_data"
)


return data
?
JSON.parse(data)
:
{

sleep:80,

recovery:75,

activity:70,

heart:65

}

}
