"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.HealthMonitorException = void 0;
class HealthMonitorException extends Error {
  constructor(domain, code) {
    super("");
    this.domain = domain;
    this.code = code;
  }
}
exports.HealthMonitorException = HealthMonitorException;
//# sourceMappingURL=HealthMonitorException.js.map