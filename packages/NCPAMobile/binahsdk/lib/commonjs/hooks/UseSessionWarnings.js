"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useSessionWarnings = void 0;
var _react = require("react");
var _binahReactNativeSdk = require("binah-react-native-sdk");
const useSessionWarnings = () => {
  const [warning, setWarning] = (0, _react.useState)();
  (0, _react.useEffect)(() => {
    const listener = _binahReactNativeSdk.SessionEventsRegistry.registerWarnings(warning => setWarning(warning));
    return () => {
      listener.remove();
    };
  }, []);
  return warning;
};
exports.useSessionWarnings = useSessionWarnings;
//# sourceMappingURL=UseSessionWarnings.js.map