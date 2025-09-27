import { useState, useEffect } from "react";
import { SessionEventsRegistry } from "../";
export const usePPPDeviceInfo = () => {
  const [deviceInfo, setDeviceInfo] = useState();
  const [batteryLevel, setBatteryLevel] = useState();
  useEffect(() => {
    const infoListener = SessionEventsRegistry.registerPPGDeviceInfo(deviceInfo => setDeviceInfo(deviceInfo));
    const batteryListener = SessionEventsRegistry.registerPPGDeviceBatteryLevel(batteryLevel => setBatteryLevel(batteryLevel));
    return () => {
      infoListener.remove();
      batteryListener.remove();
    };
  }, []);
  return {
    deviceInfo,
    batteryLevel
  };
};
//# sourceMappingURL=UsePPGDeviceInfo.js.map