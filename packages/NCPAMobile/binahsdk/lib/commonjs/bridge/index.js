"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _BridgeEvents = require("./BridgeEvents");
Object.keys(_BridgeEvents).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _BridgeEvents[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _BridgeEvents[key];
    }
  });
});
var _BridgeModelFactory = require("./BridgeModelFactory");
Object.keys(_BridgeModelFactory).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _BridgeModelFactory[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _BridgeModelFactory[key];
    }
  });
});
var _BridgeVitalSignsFactory = require("./BridgeVitalSignsFactory");
Object.keys(_BridgeVitalSignsFactory).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _BridgeVitalSignsFactory[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _BridgeVitalSignsFactory[key];
    }
  });
});
//# sourceMappingURL=index.js.map