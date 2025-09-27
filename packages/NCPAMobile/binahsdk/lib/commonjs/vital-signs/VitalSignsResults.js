"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.VitalSignsResults = void 0;
class VitalSignsResults {
  results = new Map();
  constructor(results) {
    results.forEach(vitalSign => {
      this.results.set(vitalSign.type, vitalSign);
    });
  }
  getResult(vitalSignType) {
    return this.results.get(vitalSignType);
  }
}
exports.VitalSignsResults = VitalSignsResults;
//# sourceMappingURL=VitalSignsResults.js.map