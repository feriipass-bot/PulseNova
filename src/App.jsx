import { useState } from "react"

import Login from "./components/Login"
import AppLayout from "./components/AppLayout"
import BottomNav from "./components/BottomNav"
import MoreMenu from "./components/MoreMenu"
import BrandMark from "./components/BrandMark"

import { routes } from "./app/routes"
import { getUser, logout } from "./utils/auth"
import { consumeOAuthResult } from "./services/integrations"


function App() {

  const oldUser = getUser()

  const [logged, setLogged] = useState(Boolean(oldUser?.loggedIn || oldUser?.name))
  const [started, setStarted] = useState(Boolean(oldUser?.started))

  const [page, setPage] = useState(() => consumeOAuthResult() ? "device" : "dashboard")


  function login() {
    setLogged(true)
  }


  function startApp() {
    const user = getUser() || {}
    localStorage.setItem("pulsenova_user", JSON.stringify({ ...user, started: true }))
    setStarted(true)
  }

  function handleLogout() {
    logout()
    setLogged(false)
    setStarted(false)
    setPage("dashboard")
  }


  function navigateTo(nextPage) {

    if (nextPage !== "more" && !routes[nextPage]) {
      console.warn(
        `صفحه "${nextPage}" در routes تعریف نشده است.`
      )

      return
    }

    setPage(nextPage)

    window.scrollTo(0, 0)
  }


  if (!logged) {
    return (
      <Login
        onLogin={login}
      />
    )
  }


  if (!started) {
    return (
      <main dir="rtl" className="pn-welcome">
        <div className="pn-welcome__orb pn-welcome__orb--one" />
        <div className="pn-welcome__orb pn-welcome__orb--two" />

        <section className="pn-welcome__card">
          <BrandMark size={72} withName light />
          <span className="pn-welcome__eyebrow">سلام {oldUser?.name || "دوست من"}</span>
          <h1>یک نگاه روشن‌تر به سلامت روزانه‌ات.</h1>
          <p>شاخص‌های مهم بدنت را کنار هم ببین و تصمیم‌های آگاهانه‌تری برای خواب، تمرین و ریکاوری بگیر.</p>
          <button type="button" onClick={startApp} className="pn-welcome__button">
            ورود به داشبورد
            <span aria-hidden="true">←</span>
          </button>
        </section>
      </main>
    )
  }


  return (
    <AppLayout onLogout={handleLogout}>

      <main
        dir="rtl"
        style={{
          position: "relative",
          zIndex: "1",
          minHeight: "100vh",
          paddingBottom: "110px"
        }}
      >
        {page === "more"
          ? (
            <MoreMenu
              activePage={page}
              onNavigate={navigateTo}
            />
          )
          : (
            routes[page] || routes.dashboard
          )
        }
      </main>

      <BottomNav
        activePage={page}
        onNavigate={navigateTo}
      />

    </AppLayout>
  )
}


export default App
