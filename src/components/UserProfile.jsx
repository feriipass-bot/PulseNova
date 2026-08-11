import {getUser} from "../utils/userStorage"


function UserProfile(){

const user=getUser()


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
👤 حساب کاربر
</h1>


<p>
نام:
{" "}
{user?.name || "کاربر"}
</p>


<p>
وضعیت:
فعال
</p>


</div>

)

}


export default UserProfile