import { useState } from "react"
import { getDevice, clearDevice } from "../utils/storage"


function useDevice() {

  const [device, setDevice] = useState(getDevice)



  const removeDevice = () => {

    clearDevice()

    setDevice(null)

  }



  return {
    device,
    removeDevice,
  }

}


export default useDevice
