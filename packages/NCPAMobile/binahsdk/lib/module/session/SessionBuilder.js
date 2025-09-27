import { NativeModules } from "react-native";
import { Session } from "./Session";
import { MeasurementMode } from "./MeasurementMode";
import { HealthMonitorException } from "../alerts";
import { PPGDeviceType } from "../ppg_device/PPGDeviceType";
const BinahReactNativeSDK = NativeModules.BinahReactNativeSDK;
export const SessionBuilder = {
  faceSession: async (licenseDetails, parameters, options) => {
    try {
      var _parameters$subjectDe, _parameters$subjectDe2, _parameters$subjectDe3;
      const session = new Session();
      await BinahReactNativeSDK.createSession({
        measurementMode: MeasurementMode.FACE,
        licenseKey: licenseDetails.licenseKey,
        productId: licenseDetails.productId == "" ? null : licenseDetails.productId,
        subjectSex: parameters === null || parameters === void 0 ? void 0 : (_parameters$subjectDe = parameters.subjectDemographic) === null || _parameters$subjectDe === void 0 ? void 0 : _parameters$subjectDe.sex,
        subjectAge: parameters === null || parameters === void 0 ? void 0 : (_parameters$subjectDe2 = parameters.subjectDemographic) === null || _parameters$subjectDe2 === void 0 ? void 0 : _parameters$subjectDe2.age,
        subjectWeight: parameters === null || parameters === void 0 ? void 0 : (_parameters$subjectDe3 = parameters.subjectDemographic) === null || _parameters$subjectDe3 === void 0 ? void 0 : _parameters$subjectDe3.weight,
        deviceOrientation: parameters === null || parameters === void 0 ? void 0 : parameters.deviceOrientation,
        imageFormatMode: parameters === null || parameters === void 0 ? void 0 : parameters.imageFormatMode,
        detectionAlwaysOn: parameters === null || parameters === void 0 ? void 0 : parameters.detectionAlwaysOn,
        strictMeasurementGuidance: parameters === null || parameters === void 0 ? void 0 : parameters.strictMeasurementGuidance,
        options: options
      });
      return session;
    } catch (error) {
      throw new HealthMonitorException(error.message, parseInt(error.code));
    }
  },
  /**
   * @deprecated Will be removed in future versions of the SDK
   */
  fingerSession: async (licenseDetails, options) => {
    try {
      const session = new Session();
      await BinahReactNativeSDK.createSession({
        measurementMode: MeasurementMode.FINGER,
        licenseKey: licenseDetails.licenseKey,
        productId: licenseDetails.productId == "" ? null : licenseDetails.productId,
        options: options
      });
      return session;
    } catch (error) {
      throw new HealthMonitorException(error.message, parseInt(error.code));
    }
  },
  polarSession: async (licenseDetails, parameters, options) => {
    try {
      var _parameters$subjectDe4, _parameters$subjectDe5, _parameters$subjectDe6;
      const session = new Session();
      await BinahReactNativeSDK.createPPGDeviceSession({
        licenseKey: licenseDetails.licenseKey,
        productId: licenseDetails.productId == "" ? null : licenseDetails.productId,
        deviceType: PPGDeviceType.POLAR,
        deviceId: parameters.deviceId,
        subjectSex: parameters === null || parameters === void 0 ? void 0 : (_parameters$subjectDe4 = parameters.subjectDemographic) === null || _parameters$subjectDe4 === void 0 ? void 0 : _parameters$subjectDe4.sex,
        subjectAge: parameters === null || parameters === void 0 ? void 0 : (_parameters$subjectDe5 = parameters.subjectDemographic) === null || _parameters$subjectDe5 === void 0 ? void 0 : _parameters$subjectDe5.age,
        subjectWeight: parameters === null || parameters === void 0 ? void 0 : (_parameters$subjectDe6 = parameters.subjectDemographic) === null || _parameters$subjectDe6 === void 0 ? void 0 : _parameters$subjectDe6.weight,
        options: options
      });
      return session;
    } catch (error) {
      throw new HealthMonitorException(error.message, parseInt(error.code));
    }
  }
};
//# sourceMappingURL=SessionBuilder.js.map