export class SessionEnabledVitalSigns {
  constructor(deviceEnabled, measurementModeEnabled, licenseEnabled) {
    this.deviceEnabled = deviceEnabled;
    this.measurementModeEnabled = measurementModeEnabled;
    this.licenseEnabled = licenseEnabled;
  }
  isEnabled(vitalSignType) {
    return this.deviceEnabled.isEnabled(vitalSignType) && this.measurementModeEnabled.isEnabled(vitalSignType) && this.licenseEnabled.isEnabled(vitalSignType);
  }
}
//# sourceMappingURL=SessionEnabledVitalSigns.js.map