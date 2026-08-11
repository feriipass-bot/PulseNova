const STORAGE_KEY = "pulsenova_device"


export function saveDevice(data) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(data)
  )
}


export function getDevice() {
  const data = localStorage.getItem(STORAGE_KEY)

  if (!data) {
    return null
  }

  return JSON.parse(data)
}


export function clearDevice() {
  localStorage.removeItem(STORAGE_KEY)
}