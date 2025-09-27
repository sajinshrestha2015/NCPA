"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useFinalResults = void 0;
var _react = require("react");
var _binahReactNativeSdk = require("binah-react-native-sdk");
const useFinalResults = () => {
  const [finalResults, setFinalResults] = (0, _react.useState)();
  (0, _react.useEffect)(() => {
    const listener = _binahReactNativeSdk.SessionEventsRegistry.registerFinalResults(finalResults => setFinalResults(finalResults));
    return () => {
      listener.remove();
    };
  }, []);
  return finalResults;
};
exports.useFinalResults = useFinalResults;
//# sourceMappingURL=UseFinalResults.js.map