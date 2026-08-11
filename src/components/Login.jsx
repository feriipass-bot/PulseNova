import { useState } from "react"
import { saveUser } from "../utils/userStorage"


function Login({ onLogin }) {


const [name, setName] = useState("")
const [error, setError] = useState("")



function submit(event) {
  event.preventDefault()
  const cleanName = name.trim()
  if (cleanName.length < 2) {
    setError("لطفاً نام خود را با حداقل دو حرف وارد کنید.")
    return
  }
  const user = saveUser({ name: cleanName, loggedIn: true, createdAt: new Date().toISOString() })
  onLogin(user)
}



return(

    <form
      onSubmit={submit}
dir="rtl"
style={{
background:"white",
padding:"30px",
borderRadius:"20px"
}}
>


<h1>
🔐 ورود به PulseNova
</h1>


    <input

placeholder="نام شما"

value={name}

    onChange={(event) => { setName(event.target.value); setError("") }}

style={{
padding:"15px",
width:"90%",
borderRadius:"12px"
}}

/>


    {error && <p role="alert" style={{ color: "#b91c1c" }}>{error}</p>}


<button

    type="submit"

style={{
background:"#16A085",
color:"white",
border:"none",
padding:"15px 35px",
borderRadius:"12px"
}}

>
ورود
</button>


    </form>

)

}


export default Login
