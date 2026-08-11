import { useState } from "react"

import Login from "./components/Login"
import AppLayout from "./components/AppLayout"
import BottomNav from "./components/BottomNav"
import MoreMenu from "./components/MoreMenu"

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
      <div
        dir="rtl"
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "24px",
          textAlign: "center",
          color: "#f8fafc",
          background:
            "linear-gradient(145deg, #020617, #0f172a 55%, #083344)"
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "460px",
            padding: "42px 24px",
            background: "rgba(15, 23, 42, 0.76)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "28px",
            boxShadow: "0 24px 70px rgba(0, 0, 0, 0.35)"
          }}
        >
          <div
            aria-hidden="true"
            style={{
              marginBottom: "16px",
              fontSize: "58px"
            }}
          >
            🚀
          </div>

          <h1
            style={{
              margin: "0 0 12px",
              fontSize: "38px"
            }}
          >
            PulseNova
          </h1>

          <p
            style={{
              margin: "0 0 30px",
              color: "#cbd5e1",
              fontSize: "17px"
            }}
          >
            سلامت هوشمند بدن
          </p>

          <button
            type="button"
            onClick={startApp}
            style={{
              width: "100%",
              padding: "14px 20px",
              color: "#082f49",
              background:
                "linear-gradient(135deg, #67e8f9, #22d3ee)",
              border: "none",
              borderRadius: "16px",
              fontSize: "16px",
              fontWeight: "800",
              cursor: "pointer",
              fontFamily: "inherit"
            }}
          >
            ورود به داشبورد
          </button>
        </div>
      </div>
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
