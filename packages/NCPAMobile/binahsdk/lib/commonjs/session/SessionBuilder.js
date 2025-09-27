"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SessionBuilder = void 0;
var _reactNative = require("react-native");
var _Session = require("./Session");
var _MeasurementMode = require("./MeasurementMode");
var _alerts = require("../alerts");
var _PPGDeviceType = require("../ppg_device/PPGDeviceType");
const BinahReactNativeSDK = _reactNative.NativeModules.BinahReactNativeSDK;
const SessionBuilder = {
  faceSession: async (licenseDetails, parameters, options) => {
    try {
      var _parameters$subjectDe, _parameters$subjectDe2, _parameters$subjectDe3;
      const session = new _Session.Session();
      await BinahReactNativeSDK.createSession({
        measurementMode: _MeasurementMode.MeasurementMode.FACE,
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
      throw new _alerts.HealthMonitorException(error.message, parseInt(error.code));
    }
  },
  /**
   * @deprecated Will be removed in future versions of the SDK
   */
  fingerSession: async (licenseDetails, options) => {
    try {
      const session = new _Session.Session();
      await BinahReactNativeSDK.createSession({
        measurementMode: _MeasurementMode.MeasurementMode.FINGER,
        licenseKey: licenseDetails.licenseKey,
        productId: licenseDetails.productId == "" ? null : licenseDetails.productId,
        options: options
      });
      return session;
    } catch (error) {
      throw new _alerts.HealthMonitorException(error.message, parseInt(error.code));
    }
  },
  polarSession: async (licenseDetails, parameters, options) => {
    try {
      var _parameters$subjectDe4, _parameters$subjectDe5, _parameters$subjectDe6;
      const session = new _Session.Session();
      await BinahReactNativeSDK.createPPGDeviceSession({
        licenseKey: licenseDetails.licenseKey,
        productId: licenseDetails.productId == "" ? null : licenseDetails.productId,
        deviceType: _PPGDeviceType.PPGDeviceType.POLAR,
        deviceId: parameters.deviceId,
        subjectSex: parameters === null || parameters === void 0 ? void 0 : (_parameters$subjectDe4 = parameters.subjectDemographic) === null || _parameters$subjectDe4 === void 0 ? void 0 : _parameters$subjectDe4.sex,
        subjectAge: parameters === null || parameters === void 0 ? void 0 : (_parameters$subjectDe5 = parameters.subjectDemographic) === null || _parameters$subjectDe5 === void 0 ? void 0 : _parameters$subjectDe5.age,
        subjectWeight: parameters === null || parameters === void 0 ? void 0 : (_parameters$subjectDe6 = parameters.subjectDemographic) === null || _parameters$subjectDe6 === void 0 ? void 0 : _parameters$subjectDe6.weight,
        options: options
      });
      return session;
    } catch (error) {
      throw new _alerts.HealthMonitorException(error.message, parseInt(error.code));
    }
  }
};
exports.SessionBuilder = SessionBuilder;
//# sourceMappingURL=SessionBuilder.js.map