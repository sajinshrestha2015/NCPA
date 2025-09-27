"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BridgeVitalSignsFactory = void 0;
var _vitalSigns = require("../vital-signs");
const vitalSignsResolver = {};
vitalSignsResolver[_vitalSigns.VitalSignTypes.PULSE_RATE] = (value, confidence) => new _vitalSigns.VitalSignPulseRate(Number(value), confidence);
vitalSignsResolver[_vitalSigns.VitalSignTypes.RESPIRATION_RATE] = (value, confidence) => new _vitalSigns.VitalSignRespirationRate(Number(value), confidence);
vitalSignsResolver[_vitalSigns.VitalSignTypes.OXYGEN_SATURATION] = value => new _vitalSigns.VitalSignOxygenSaturation(Number(value));
vitalSignsResolver[_vitalSigns.VitalSignTypes.SDNN] = (value, confidence) => new _vitalSigns.VitalSignSDNN(Number(value), confidence);
vitalSignsResolver[_vitalSigns.VitalSignTypes.STRESS_LEVEL] = value => new _vitalSigns.VitalSignStressLevel(Number(value));
vitalSignsResolver[_vitalSigns.VitalSignTypes.RRI] = (value, confidence) => {
  const rriArray = value.map(obj => obj);
  new _vitalSigns.VitalSignRRI(rriArray, confidence);
};
vitalSignsResolver[_vitalSigns.VitalSignTypes.BLOOD_PRESSURE] = value => new _vitalSigns.VitalSignBloodPressure(value);
vitalSignsResolver[_vitalSigns.VitalSignTypes.STRESS_INDEX] = value => new _vitalSigns.VitalSignStressIndex(Number(value));
vitalSignsResolver[_vitalSigns.VitalSignTypes.MEAN_RRI] = (value, confidence) => new _vitalSigns.VitalSignMeanRRI(Number(value), confidence);
vitalSignsResolver[_vitalSigns.VitalSignTypes.RMSSD] = value => new _vitalSigns.VitalSignRMSSD(Number(value));
vitalSignsResolver[_vitalSigns.VitalSignTypes.SD1] = value => new _vitalSigns.VitalSignSD1(Number(value));
vitalSignsResolver[_vitalSigns.VitalSignTypes.SD2] = value => new _vitalSigns.VitalSignSD2(Number(value));
vitalSignsResolver[_vitalSigns.VitalSignTypes.PRQ] = (value, confidence) => new _vitalSigns.VitalSignPRQ(Number(value), confidence);
vitalSignsResolver[_vitalSigns.VitalSignTypes.PNS_INDEX] = value => new _vitalSigns.VitalSignPNSIndex(Number(value));
vitalSignsResolver[_vitalSigns.VitalSignTypes.PNS_ZONE] = value => new _vitalSigns.VitalSignPNSZone(Number(value));
vitalSignsResolver[_vitalSigns.VitalSignTypes.SNS_INDEX] = value => new _vitalSigns.VitalSignSNSIndex(Number(value));
vitalSignsResolver[_vitalSigns.VitalSignTypes.SNS_ZONE] = value => new _vitalSigns.VitalSignSNSZone(Number(value));
vitalSignsResolver[_vitalSigns.VitalSignTypes.WELLNESS_INDEX] = value => new _vitalSigns.VitalSignWellnessIndex(Number(value));
vitalSignsResolver[_vitalSigns.VitalSignTypes.WELLNESS_LEVEL] = value => new _vitalSigns.VitalSignWellnessLevel(Number(value));
vitalSignsResolver[_vitalSigns.VitalSignTypes.LFHF] = value => new _vitalSigns.VitalSignLFHF(Number(value));
vitalSignsResolver[_vitalSigns.VitalSignTypes.HEMOGLOBIN] = value => new _vitalSigns.VitalSignHemoglobin(Number(value));
vitalSignsResolver[_vitalSigns.VitalSignTypes.HEMOGLOBIN_A1C] = value => new _vitalSigns.VitalSignHemoglobinA1C(Number(value));
const BridgeVitalSignsFactory = {
  createVitalSign: vitalSign => {
    var _vitalSignsResolver$v;
    const vitalSignInfo = vitalSign;
    const confidenceInfo = vitalSignInfo.confidence;
    var confidence = null;
    if (confidenceInfo) {
      confidence = {
        level: confidenceInfo.level
      };
    }
    return ((_vitalSignsResolver$v = vitalSignsResolver[vitalSignInfo.type]) === null || _vitalSignsResolver$v === void 0 ? void 0 : _vitalSignsResolver$v.call(vitalSignsResolver, vitalSignInfo.value, confidence)) ?? null;
  },
  createFinalResults(results) {
    const vitalSigns = results.map(vitalSign => this.createVitalSign(vitalSign)).filter(vitalSign => vitalSign != null);
    return new _vitalSigns.VitalSignsResults(vitalSigns);
  }
};
exports.BridgeVitalSignsFactory = BridgeVitalSignsFactory;
//# sourceMappingURL=BridgeVitalSignsFactory.js.map