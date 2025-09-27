"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.EnabledVitalSigns = void 0;
class EnabledVitalSigns {
  constructor(enabledVitalSigns) {
    this.enabledVitalSigns = enabledVitalSigns;
  }
  isEnabled(vitalSignType) {
    return (this.enabledVitalSigns & vitalSignType) > 0;
  }
}
exports.EnabledVitalSigns = EnabledVitalSigns;
//# sourceMappingURL=EnabledVitalSigns.js.map