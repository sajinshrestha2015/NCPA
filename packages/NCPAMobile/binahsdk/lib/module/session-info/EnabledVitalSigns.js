export class EnabledVitalSigns {
  constructor(enabledVitalSigns) {
    this.enabledVitalSigns = enabledVitalSigns;
  }
  isEnabled(vitalSignType) {
    return (this.enabledVitalSigns & vitalSignType) > 0;
  }
}
//# sourceMappingURL=EnabledVitalSigns.js.map