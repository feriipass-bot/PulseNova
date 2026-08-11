import Header from "./Header"


function AppLayout({ children, onLogout }) {

  return (
    <div
      dir="rtl"
      style={{
        minHeight: "100vh",
        padding: "20px 20px 100px",
        background: "#F4F7F9"
      }}
    >
      <Header onLogout={onLogout} />

      <div>
        {children}
      </div>
    </div>
  )
}


export default AppLayout
