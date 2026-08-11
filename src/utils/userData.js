export function saveUserProfile(data){


localStorage.setItem(

"pulsenova_profile",

JSON.stringify(data)

)


}




export function getUserProfile(){


const data =
localStorage.getItem(
"pulsenova_profile"
)



return data
?
JSON.parse(data)
:
{

name:"",

age:"",

goal:""

}


}




export function updateUserProfile(key,value){


const old=getUserProfile()



const updated={

...old,

[key]:value

}



saveUserProfile(updated)



return updated

}