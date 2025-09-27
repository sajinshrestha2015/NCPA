"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useSessionErrors = void 0;
var _react = require("react");
var _binahReactNativeSdk = require("binah-react-native-sdk");
const useSessionErrors = () => {
  const [error, setError] = (0, _react.useState)();
  (0, _react.useEffect)(() => {
    const listener = _binahReactNativeSdk.SessionEventsRegistry.registerErrors(error => setError(error));
    return () => {
      listener.remove();
    };
  }, []);
  return error;
};
exports.useSessionErrors = useSessionErrors;
//# sourceMappingURL=UseSessionErrors.js.map