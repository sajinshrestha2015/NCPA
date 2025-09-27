"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useImages = void 0;
var _react = require("react");
var _binahReactNativeSdk = require("binah-react-native-sdk");
const useImages = () => {
  const [imageData, setImageData] = (0, _react.useState)();
  (0, _react.useEffect)(() => {
    const listener = _binahReactNativeSdk.SessionEventsRegistry.registerImages(imageData => setImageData(imageData));
    return () => {
      listener.remove();
    };
  }, []);
  return imageData;
};
exports.useImages = useImages;
//# sourceMappingURL=UseImages.js.map