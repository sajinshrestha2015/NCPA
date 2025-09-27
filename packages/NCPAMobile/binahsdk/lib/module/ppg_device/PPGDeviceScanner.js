import { NativeEventEmitter, NativeModules, Platform } from "react-native";
import uuid from 'react-native-uuid';
import { BridgeEvents, BridgeModelFactory } from "../bridge";
import { HealthMonitorException } from "..";
const BinahReactNativeSDK = NativeModules.BinahReactNativeSDK;
const emitter = new NativeEventEmitter(Platform.OS == 'ios' ? NativeModules.BinahEventEmitter : null);
export class PPGDeviceScanner {
  constructor(ppgDeviceType) {
    this.deviceType = ppgDeviceType;
    this.scannerId = uuid.v4();
  }
  async start(timeout, onPPGDeviceDiscovered, onPPGDeviceScanFinished) {
    if (this.onPPGDeviceDiscovered) {
      this.onPPGDeviceDiscovered.remove();
    }
    if (this.onPPGDeviceScanFinished) {
      this.onPPGDeviceScanFinished.remove();
    }
    this.onPPGDeviceDiscovered = emitter.addListener(BridgeEvents.ppgDeviceDiscovered, data => {
      const scanResult = data;
      if (scanResult.scannerId == this.scannerId) {
        onPPGDeviceDiscovered(BridgeModelFactory.createPPGDevice(scanResult.device));
      }
    });
    this.onPPGDeviceScanFinished = emitter.addListener(BridgeEvents.ppgDeviceScanFinished, data => {
      const result = data;
      if (result.scannerId == this.scannerId) {
        onPPGDeviceScanFinished();
      }
    });
    try {
      await BinahReactNativeSDK.startPPGDevicesScan(this.scannerId, this.deviceType, timeout ?? 0);
    } catch (error) {
      throw new HealthMonitorException(error.message, parseInt(error.code));
    }
  }
  async stop() {
    await BinahReactNativeSDK.stopPPGDevicesScan(this.scannerId);
  }
}
//# sourceMappingURL=PPGDeviceScanner.js.map