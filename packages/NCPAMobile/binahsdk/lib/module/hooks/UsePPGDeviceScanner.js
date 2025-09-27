import "../ppg_device";
import { useState, useRef, useEffect } from "react";
import { PPGDeviceScanner } from "../ppg_device";
export const usePPGDeviceScanner = deviceType => {
  const [discoveredPPGDevice, setDiscoveredDevice] = useState();
  const [isScanning, setIsScanning] = useState();
  const ppgScanner = useRef();
  useEffect(() => {
    ppgScanner.current = new PPGDeviceScanner(deviceType);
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
//# sourceMappingURL=UsePPGDeviceScanner.js.map