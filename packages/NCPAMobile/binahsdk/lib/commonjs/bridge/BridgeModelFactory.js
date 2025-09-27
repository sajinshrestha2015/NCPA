"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BridgeModelFactory = void 0;
var _sessionInfo = require("../session-info");
const BridgeModelFactory = {
  createImageData: data => {
    const imageInfo = data;
    return {
      imageWidth: imageInfo.width,
      imageHeight: imageInfo.height,
      roi: imageInfo.roi,
      imageValidity: imageInfo.validity
    };
  },
  createWarningData: data => {
    const warningInfo = data;
    return {
      domain: warningInfo.domain,
      code: warningInfo.code
    };
  },
  createErrorData: data => {
    const errorInfo = data;
    return {
      domain: errorInfo.domain,
      code: errorInfo.code
    };
  },
  createSessionState: data => {
    return data;
  },
  createLicenseInfo: data => {
    const licenseInfo = data;
    if (licenseInfo.offline_measurements_total == null) {
      return {
        activationInfo: {
          activationId: licenseInfo.activation_id
        }
      };
    }
    return {
      activationInfo: {
        activationId: licenseInfo.activation_id
      },
      offlineMeasurements: {
        totalMeasurements: licenseInfo.offline_measurements_total,
        remainingMeasurements: licenseInfo.offline_measurements_remaining ?? 0,
        measurementEndTimestamp: licenseInfo.offline_measurements_end_timestamp ?? 0
      }
    };
  },
  createEnabledVitalSigns(data) {
    const enabledVitalSignsInfo = data;
    return new _sessionInfo.SessionEnabledVitalSigns(new _sessionInfo.EnabledVitalSigns(enabledVitalSignsInfo.device_enabled), new _sessionInfo.EnabledVitalSigns(enabledVitalSignsInfo.measurement_mode_enabled), new _sessionInfo.EnabledVitalSigns(enabledVitalSignsInfo.license_enabled));
  },
  createPPGDevice: data => {
    const ppgDevice = data;
    return {
      deviceId: ppgDevice.deviceId,
      deviceType: ppgDevice.deviceType
    };
  },
  createPPGDeviceInfo: data => {
    return data;
  },
  createPPGDeviceBatteryLevel: data => {
    return data;
  }
};
exports.BridgeModelFactory = BridgeModelFactory;
//# sourceMappingURL=BridgeModelFactory.js.map