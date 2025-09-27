"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.VitalSignSDNN = void 0;
var _VitalSignTypes = require("../VitalSignTypes");
var _VitalSignBase = require("./VitalSignBase");
class VitalSignSDNN extends _VitalSignBase.VitalSignBase {
  constructor(value) {
    let confidence = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    super(_VitalSignTypes.VitalSignTypes.SDNN, value);
    this.confidence = confidence;
  }
}
exports.VitalSignSDNN = VitalSignSDNN;
//# sourceMappingURL=VitalSignSDNN.js.map