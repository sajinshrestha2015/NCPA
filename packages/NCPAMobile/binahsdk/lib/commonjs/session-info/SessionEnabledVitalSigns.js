"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SessionEnabledVitalSigns = void 0;
class SessionEnabledVitalSigns {
  constructor(deviceEnabled, measurementModeEnabled, licenseEnabled) {
    this.deviceEnabled = deviceEnabled;
    this.measurementModeEnabled = measurementModeEnabled;
    this.licenseEnabled = licenseEnabled;
  }
  isEnabled(vitalSignType) {
    return this.deviceEnabled.isEnabled(vitalSignType) && this.measurementModeEnabled.isEnabled(vitalSignType) && this.licenseEnabled.isEnabled(vitalSignType);
  }
}
exports.SessionEnabledVitalSigns = SessionEnabledVitalSigns;
//# sourceMappingURL=SessionEnabledVitalSigns.js.map