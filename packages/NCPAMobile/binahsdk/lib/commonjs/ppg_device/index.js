"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _PPGDevice = require("./PPGDevice");
Object.keys(_PPGDevice).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _PPGDevice[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _PPGDevice[key];
    }
  });
});
var _PPGDeviceScanner = require("./PPGDeviceScanner");
Object.keys(_PPGDeviceScanner).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _PPGDeviceScanner[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _PPGDeviceScanner[key];
    }
  });
});
var _PPGDeviceType = require("./PPGDeviceType");
Object.keys(_PPGDeviceType).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _PPGDeviceType[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _PPGDeviceType[key];
    }
  });
});
var _PPGDeviceInfo = require("./PPGDeviceInfo");
Object.keys(_PPGDeviceInfo).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _PPGDeviceInfo[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _PPGDeviceInfo[key];
    }
  });
});
var _PPGDeviceBatteryLevel = require("./PPGDeviceBatteryLevel");
Object.keys(_PPGDeviceBatteryLevel).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _PPGDeviceBatteryLevel[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _PPGDeviceBatteryLevel[key];
    }
  });
});
//# sourceMappingURL=index.js.map