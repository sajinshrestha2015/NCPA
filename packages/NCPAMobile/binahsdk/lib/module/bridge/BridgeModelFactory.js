import { SessionEnabledVitalSigns, EnabledVitalSigns } from '../session-info';
export const BridgeModelFactory = {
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
    return new SessionEnabledVitalSigns(new EnabledVitalSigns(enabledVitalSignsInfo.device_enabled), new EnabledVitalSigns(enabledVitalSignsInfo.measurement_mode_enabled), new EnabledVitalSigns(enabledVitalSignsInfo.license_enabled));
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
//# sourceMappingURL=BridgeModelFactory.js.map