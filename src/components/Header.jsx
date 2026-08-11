import useDevice from "../hooks/useDevice"
import { getUser } from "../utils/userStorage"


function Header({ onLogout }) {

  const { device } = useDevice()
  const user = getUser() || {}


  return (
    <div
      dir="rtl"
      style={{
        background:"white",
        borderRadius:"18px",
        padding:"18px 25px",
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",
        boxShadow:"0 6px 20px rgba(0,0,0,0.06)",
        marginBottom:"25px",
      }}
    >

      <div>

        <h2
          style={{
            margin:0,
            color:"#16A085"
          }}
        >
          PulseNova
        </h2>

        <small style={{color:"#6B7280"}}>
          تحلیل هوشمند سلامت
        </small>

      </div>



      <div style={{textAlign:"left"}}>

        <strong>
          👤 {user.name || "کاربر PulseNova"}
        </strong>

        <br/>

        <small style={{color:"#6B7280"}}>
          {user.email || "حساب محلی"}
        </small>

        <br/>

        <small style={{color:"#6B7280"}}>
          دستگاه:
          {" "}
          {device
            ? device.name.toUpperCase()
            : "متصل نیست"}
        </small>

        {
          device &&
          <>

          <br/>

          <small style={{color:"#16A085"}}>
            وضعیت: {device.status}
          </small>

          </>
        }

        <br />
        <button type="button" onClick={onLogout} style={{ marginTop: 8, border: 0, background: "transparent", color: "#b91c1c", cursor: "pointer" }}>
          خروج
        </button>

      </div>


    </div>
  )
}


export default Header
