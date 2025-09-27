"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useEnabledVitalSigns = void 0;
var _react = require("react");
var _binahReactNativeSdk = require("binah-react-native-sdk");
const useEnabledVitalSigns = () => {
  const [enableVitalSigns, setEnabledVitalSigns] = (0, _react.useState)();
  (0, _react.useEffect)(() => {
    const listener = _binahReactNativeSdk.SessionEventsRegistry.registerEnabledVitalSigns(enableVitalSigns => setEnabledVitalSigns(enableVitalSigns));
    return () => {
      listener.remove();
    };
  }, []);
  return enableVitalSigns;
};
exports.useEnabledVitalSigns = useEnabledVitalSigns;
//# sourceMappingURL=UseEnabledVitalSigns.js.map