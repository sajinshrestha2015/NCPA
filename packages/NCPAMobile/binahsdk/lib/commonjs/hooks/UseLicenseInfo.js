"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useLicenseInfo = void 0;
var _react = require("react");
var _binahReactNativeSdk = require("binah-react-native-sdk");
const useLicenseInfo = () => {
  const [licenseInfo, setLiceseInfo] = (0, _react.useState)();
  (0, _react.useEffect)(() => {
    const listener = _binahReactNativeSdk.SessionEventsRegistry.registerLicenseInfo(licenseInfo => setLiceseInfo(licenseInfo));
    return () => {
      listener.remove();
    };
  }, []);
  return licenseInfo;
};
exports.useLicenseInfo = useLicenseInfo;
//# sourceMappingURL=UseLicenseInfo.js.map