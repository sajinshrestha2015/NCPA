"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useVitalSigns = void 0;
var _react = require("react");
var _binahReactNativeSdk = require("binah-react-native-sdk");
const useVitalSigns = () => {
  const [vitalSign, setVitalSign] = (0, _react.useState)();
  (0, _react.useEffect)(() => {
    const listener = _binahReactNativeSdk.SessionEventsRegistry.registerVitalSigns(vitalSign => setVitalSign(vitalSign));
    return () => {
      listener.remove();
    };
  }, []);
  return vitalSign;
};
exports.useVitalSigns = useVitalSigns;
//# sourceMappingURL=UseVitalSigns.js.map