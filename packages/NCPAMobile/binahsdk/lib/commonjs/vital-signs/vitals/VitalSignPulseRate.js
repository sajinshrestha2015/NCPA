"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.VitalSignPulseRate = void 0;
var _VitalSignTypes = require("../VitalSignTypes");
var _VitalSignBase = require("./VitalSignBase");
class VitalSignPulseRate extends _VitalSignBase.VitalSignBase {
  constructor(value) {
    let confidence = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    super(_VitalSignTypes.VitalSignTypes.PULSE_RATE, value);
    this.confidence = confidence;
  }
}
exports.VitalSignPulseRate = VitalSignPulseRate;
//# sourceMappingURL=VitalSignPulseRate.js.map