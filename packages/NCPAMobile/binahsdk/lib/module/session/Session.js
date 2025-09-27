import { HealthMonitorException } from "../alerts";
import { NativeModules } from "react-native";
const BinahReactNativeSDK = NativeModules.BinahReactNativeSDK;
export class Session {
  async start(measurementDuration) {
    try {
      await BinahReactNativeSDK.start(measurementDuration);
    } catch (error) {
      throw new HealthMonitorException(error.message, parseInt(error.code));
    }
  }
  async stop() {
    try {
      await BinahReactNativeSDK.stop();
    } catch (error) {
      throw new HealthMonitorException(error.message, parseInt(error.code));
    }
  }
  async terminate() {
    await BinahReactNativeSDK.terminate();
  }
  getSessionState() {
    return BinahReactNativeSDK.getSessionState();
  }
}
//# sourceMappingURL=Session.js.map