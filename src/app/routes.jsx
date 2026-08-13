import DashboardPage from "../pages/DashboardPage"
import SleepPage from "../pages/SleepPage"
import ProfilePage from "../pages/ProfilePage"

import Recovery from "../components/Recovery"
import Training from "../components/Training"
import HeartRate from "../components/HeartRate"

import Summary from "../components/Summary"
import AICoach from "../components/AICoach"
import DeviceConnect from "../components/DeviceConnect"

import SmartAlerts from "../components/SmartAlerts"
import WeeklyReport from "../components/WeeklyReport"

import Goals from "../components/Goals"
import History from "../components/History"
import Achievements from "../components/Achievements"
import Activity from "../components/Activity"

import UserProfile from "../components/UserProfile"
import HealthStatus from "../components/HealthStatus"

import SyncCenter from "../components/SyncCenter"
import Settings from "../components/Settings"
import Privacy from "../components/Privacy"


export const routes = {

  dashboard: <DashboardPage />,

  summary: <Summary />,

  sleep: <SleepPage />,

  recovery: <Recovery />,

  training: <Training />,

  heart: <HeartRate />,

  coach: <AICoach />,

  device: <DeviceConnect />,

  alerts: <SmartAlerts />,

  report: <WeeklyReport />,

  goals: <Goals />,

  history: <History />,

  achievements: <Achievements />,

  activity: <Activity />,

  health: <HealthStatus />,

  user: <UserProfile />,

  sync: <SyncCenter />,

  settings: <Settings />,

  privacy: <Privacy />,

  profile: <ProfilePage />

}
