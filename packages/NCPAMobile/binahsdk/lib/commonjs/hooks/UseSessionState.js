"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useSessionState = void 0;
var _react = require("react");
var _binahReactNativeSdk = require("binah-react-native-sdk");
const useSessionState = () => {
  const [sessionState, setSessionState] = (0, _react.useState)();
  (0, _react.useEffect)(() => {
    const listener = _binahReactNativeSdk.SessionEventsRegistry.registerSessionState(state => setSessionState(state));
    return () => {
      listener.remove();
    };
  }, []);
  return sessionState;
};
exports.useSessionState = useSessionState;
//# sourceMappingURL=UseSessionState.js.map