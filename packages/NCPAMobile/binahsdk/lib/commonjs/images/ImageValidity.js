"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ImageValidity = void 0;
let ImageValidity = /*#__PURE__*/function (ImageValidity) {
  ImageValidity[ImageValidity["VALID"] = 0] = "VALID";
  ImageValidity[ImageValidity["INVALID_DEVICE_ORIENTATION"] = 1] = "INVALID_DEVICE_ORIENTATION";
  ImageValidity[ImageValidity["INVALID_ROI"] = 2] = "INVALID_ROI";
  ImageValidity[ImageValidity["TILTED_HEAD"] = 3] = "TILTED_HEAD";
  ImageValidity[ImageValidity["FACE_TOO_FAR"] = 4] = "FACE_TOO_FAR";
  ImageValidity[ImageValidity["UNEVEN_LIGHT"] = 5] = "UNEVEN_LIGHT";
  return ImageValidity;
}({});
exports.ImageValidity = ImageValidity;
//# sourceMappingURL=ImageValidity.js.map