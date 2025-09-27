"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.VitalSignRRI = void 0;
var _VitalSignTypes = require("../VitalSignTypes");
var _VitalSignBase = require("./VitalSignBase");
class VitalSignRRI extends _VitalSignBase.VitalSignBase {
  constructor(value) {
    let confidence = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    super(_VitalSignTypes.VitalSignTypes.RRI, value);
    this.confidence = confidence;
  }
}
exports.VitalSignRRI = VitalSignRRI;
//# sourceMappingURL=VitalSignRRI.js.map