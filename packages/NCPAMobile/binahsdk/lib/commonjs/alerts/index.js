"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _WarningData = require("./WarningData");
Object.keys(_WarningData).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _WarningData[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _WarningData[key];
    }
  });
});
var _ErrorData = require("./ErrorData");
Object.keys(_ErrorData).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _ErrorData[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _ErrorData[key];
    }
  });
});
var _AlertCodes = require("./AlertCodes");
Object.keys(_AlertCodes).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _AlertCodes[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _AlertCodes[key];
    }
  });
});
var _HealthMonitorException = require("./HealthMonitorException");
Object.keys(_HealthMonitorException).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _HealthMonitorException[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _HealthMonitorException[key];
    }
  });
});
//# sourceMappingURL=index.js.map