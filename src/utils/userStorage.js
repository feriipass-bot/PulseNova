const USER_KEY = "pulsenova_user"

export function saveUser(updates) {
  const current = getUser() || {}
  const nextUser = { ...current, ...updates }
  localStorage.setItem(USER_KEY, JSON.stringify(nextUser))
  window.dispatchEvent(new CustomEvent("pulsenova:user", { detail: nextUser }))
  return nextUser
}

export function getUser() {
  try {
    const data = localStorage.getItem(USER_KEY)
    return data ? JSON.parse(data) : null
  } catch {
    localStorage.removeItem(USER_KEY)
    return null
  }
}

export function removeUser() {
  localStorage.removeItem(USER_KEY)
}
