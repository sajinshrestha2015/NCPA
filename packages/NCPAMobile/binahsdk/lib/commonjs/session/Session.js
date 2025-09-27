"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Session = void 0;
var _alerts = require("../alerts");
var _reactNative = require("react-native");
const BinahReactNativeSDK = _reactNative.NativeModules.BinahReactNativeSDK;
class Session {
  async start(measurementDuration) {
    try {
      await BinahReactNativeSDK.start(measurementDuration);
    } catch (error) {
      throw new _alerts.HealthMonitorException(error.message, parseInt(error.code));
    }
  }
  async stop() {
    try {
      await BinahReactNativeSDK.stop();
    } catch (error) {
      throw new _alerts.HealthMonitorException(error.message, parseInt(error.code));
    }
  }
  async terminate() {
    await BinahReactNativeSDK.terminate();
  }
  getSessionState() {
    return BinahReactNativeSDK.getSessionState();
  }
}
exports.Session = Session;
//# sourceMappingURL=Session.js.map