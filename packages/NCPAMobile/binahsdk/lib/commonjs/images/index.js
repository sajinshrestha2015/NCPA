"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _ImageData = require("./ImageData");
Object.keys(_ImageData).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _ImageData[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _ImageData[key];
    }
  });
});
var _DetectionRect = require("./DetectionRect");
Object.keys(_DetectionRect).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _DetectionRect[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _DetectionRect[key];
    }
  });
});
var _ImageValidity = require("./ImageValidity");
Object.keys(_ImageValidity).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _ImageValidity[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _ImageValidity[key];
    }
  });
});
//# sourceMappingURL=index.js.map