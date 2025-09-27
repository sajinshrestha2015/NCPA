"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PPGDeviceScanner = void 0;
var _reactNative = require("react-native");
var _reactNativeUuid = _interopRequireDefault(require("react-native-uuid"));
var _bridge = require("../bridge");
var _ = require("..");
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }
const BinahReactNativeSDK = _reactNative.NativeModules.BinahReactNativeSDK;
const emitter = new _reactNative.NativeEventEmitter(_reactNative.Platform.OS == 'ios' ? _reactNative.NativeModules.BinahEventEmitter : null);
class PPGDeviceScanner {
  constructor(ppgDeviceType) {
    this.deviceType = ppgDeviceType;
    this.scannerId = _reactNativeUuid.default.v4();
  }
  async start(timeout, onPPGDeviceDiscovered, onPPGDeviceScanFinished) {
    if (this.onPPGDeviceDiscovered) {
      this.onPPGDeviceDiscovered.remove();
    }
    if (this.onPPGDeviceScanFinished) {
      this.onPPGDeviceScanFinished.remove();
    }
    this.onPPGDeviceDiscovered = emitter.addListener(_bridge.BridgeEvents.ppgDeviceDiscovered, data => {
      const scanResult = data;
      if (scanResult.scannerId == this.scannerId) {
        onPPGDeviceDiscovered(_bridge.BridgeModelFactory.createPPGDevice(scanResult.device));
      }
    });
    this.onPPGDeviceScanFinished = emitter.addListener(_bridge.BridgeEvents.ppgDeviceScanFinished, data => {
      const result = data;
      if (result.scannerId == this.scannerId) {
        onPPGDeviceScanFinished();
      }
    });
    try {
      await BinahReactNativeSDK.startPPGDevicesScan(this.scannerId, this.deviceType, timeout ?? 0);
    } catch (error) {
      throw new _.HealthMonitorException(error.message, parseInt(error.code));
    }
  }
  async stop() {
    await BinahReactNativeSDK.stopPPGDevicesScan(this.scannerId);
  }
}
exports.PPGDeviceScanner = PPGDeviceScanner;
//# sourceMappingURL=PPGDeviceScanner.js.map