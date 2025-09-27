"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _exportNames = {};
exports.default = void 0;
var _package = require("../package.json");
var _session = require("./session");
Object.keys(_session).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _session[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _session[key];
    }
  });
});
var _images = require("./images");
Object.keys(_images).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _images[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _images[key];
    }
  });
});
var _sessionInfo = require("./session-info");
Object.keys(_sessionInfo).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _sessionInfo[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _sessionInfo[key];
    }
  });
});
var _vitalSigns = require("./vital-signs");
Object.keys(_vitalSigns).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _vitalSigns[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _vitalSigns[key];
    }
  });
});
var _ui = require("./ui");
Object.keys(_ui).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _ui[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _ui[key];
    }
  });
});
var _alerts = require("./alerts");
Object.keys(_alerts).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _alerts[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _alerts[key];
    }
  });
});
var _SessionEventsRegistry = require("./SessionEventsRegistry");
Object.keys(_SessionEventsRegistry).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _SessionEventsRegistry[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _SessionEventsRegistry[key];
    }
  });
});
var _hooks = require("./hooks");
Object.keys(_hooks).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _hooks[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _hooks[key];
    }
  });
});
var _ppg_device = require("./ppg_device");
Object.keys(_ppg_device).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _ppg_device[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _ppg_device[key];
    }
  });
});
const BinahReackNativeSDK = {
  version: _package.version,
  build: _package.build
};
var _default = BinahReackNativeSDK;
exports.default = _default;
//# sourceMappingURL=index.js.map