"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.usePPGDeviceScanner = void 0;
var _ppg_device = require("../ppg_device");
var _react = require("react");
const usePPGDeviceScanner = deviceType => {
  const [discoveredPPGDevice, setDiscoveredDevice] = (0, _react.useState)();
  const [isScanning, setIsScanning] = (0, _react.useState)();
  const ppgScanner = (0, _react.useRef)();
  (0, _react.useEffect)(() => {
    ppgScanner.current = new _ppg_device.PPGDeviceScanner(deviceType);
    return () => {
      var _ppgScanner$current;
      (_ppgScanner$current = ppgScanner.current) === null || _ppgScanner$current === void 0 ? void 0 : _ppgScanner$current.stop();
    };
  }, []);
  const startScan = async timeoutDuration => {
    var _ppgScanner$current2;
    await ((_ppgScanner$current2 = ppgScanner.current) === null || _ppgScanner$current2 === void 0 ? void 0 : _ppgScanner$current2.start(timeoutDuration, ppgDevice => {
      setDiscoveredDevice(ppgDevice);
    }, () => {
      setIsScanning(false);
    }));
    setIsScanning(true);
  };
  const stopScan = () => {
    var _ppgScanner$current3;
    (_ppgScanner$current3 = ppgScanner.current) === null || _ppgScanner$current3 === void 0 ? void 0 : _ppgScanner$current3.stop();
    setIsScanning(false);
  };
  return {
    startScan,
    stopScan,
    isScanning,
    discoveredPPGDevice
  };
};
exports.usePPGDeviceScanner = usePPGDeviceScanner;
//# sourceMappingURL=UsePPGDeviceScanner.js.map