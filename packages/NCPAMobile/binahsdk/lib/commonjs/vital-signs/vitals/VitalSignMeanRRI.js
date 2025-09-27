"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.VitalSignMeanRRI = void 0;
var _VitalSignTypes = require("../VitalSignTypes");
var _VitalSignBase = require("./VitalSignBase");
class VitalSignMeanRRI extends _VitalSignBase.VitalSignBase {
  constructor(value) {
    let confidence = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    super(_VitalSignTypes.VitalSignTypes.MEAN_RRI, value);
    this.confidence = confidence;
  }
}
exports.VitalSignMeanRRI = VitalSignMeanRRI;
//# sourceMappingURL=VitalSignMeanRRI.js.map