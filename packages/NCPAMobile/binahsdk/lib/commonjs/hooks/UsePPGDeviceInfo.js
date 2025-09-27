"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.usePPPDeviceInfo = void 0;
var _react = require("react");
var _ = require("../");
const usePPPDeviceInfo = () => {
  const [deviceInfo, setDeviceInfo] = (0, _react.useState)();
  const [batteryLevel, setBatteryLevel] = (0, _react.useState)();
  (0, _react.useEffect)(() => {
    const infoListener = _.SessionEventsRegistry.registerPPGDeviceInfo(deviceInfo => setDeviceInfo(deviceInfo));
    const batteryListener = _.SessionEventsRegistry.registerPPGDeviceBatteryLevel(batteryLevel => setBatteryLevel(batteryLevel));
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
exports.usePPPDeviceInfo = usePPPDeviceInfo;
//# sourceMappingURL=UsePPGDeviceInfo.js.map