import { VitalSignTypes, VitalSignsResults, VitalSignPulseRate, VitalSignRespirationRate, VitalSignBloodPressure, VitalSignStressIndex, VitalSignMeanRRI, VitalSignOxygenSaturation, VitalSignSDNN, VitalSignStressLevel, VitalSignRMSSD, VitalSignSD1, VitalSignSD2, VitalSignPRQ, VitalSignPNSIndex, VitalSignPNSZone, VitalSignSNSIndex, VitalSignSNSZone, VitalSignWellnessIndex, VitalSignWellnessLevel, VitalSignLFHF, VitalSignHemoglobin, VitalSignHemoglobinA1C, VitalSignRRI } from "../vital-signs";
const vitalSignsResolver = {};
vitalSignsResolver[VitalSignTypes.PULSE_RATE] = (value, confidence) => new VitalSignPulseRate(Number(value), confidence);
vitalSignsResolver[VitalSignTypes.RESPIRATION_RATE] = (value, confidence) => new VitalSignRespirationRate(Number(value), confidence);
vitalSignsResolver[VitalSignTypes.OXYGEN_SATURATION] = value => new VitalSignOxygenSaturation(Number(value));
vitalSignsResolver[VitalSignTypes.SDNN] = (value, confidence) => new VitalSignSDNN(Number(value), confidence);
vitalSignsResolver[VitalSignTypes.STRESS_LEVEL] = value => new VitalSignStressLevel(Number(value));
vitalSignsResolver[VitalSignTypes.RRI] = (value, confidence) => {
  const rriArray = value.map(obj => obj);
  new VitalSignRRI(rriArray, confidence);
};
vitalSignsResolver[VitalSignTypes.BLOOD_PRESSURE] = value => new VitalSignBloodPressure(value);
vitalSignsResolver[VitalSignTypes.STRESS_INDEX] = value => new VitalSignStressIndex(Number(value));
vitalSignsResolver[VitalSignTypes.MEAN_RRI] = (value, confidence) => new VitalSignMeanRRI(Number(value), confidence);
vitalSignsResolver[VitalSignTypes.RMSSD] = value => new VitalSignRMSSD(Number(value));
vitalSignsResolver[VitalSignTypes.SD1] = value => new VitalSignSD1(Number(value));
vitalSignsResolver[VitalSignTypes.SD2] = value => new VitalSignSD2(Number(value));
vitalSignsResolver[VitalSignTypes.PRQ] = (value, confidence) => new VitalSignPRQ(Number(value), confidence);
vitalSignsResolver[VitalSignTypes.PNS_INDEX] = value => new VitalSignPNSIndex(Number(value));
vitalSignsResolver[VitalSignTypes.PNS_ZONE] = value => new VitalSignPNSZone(Number(value));
vitalSignsResolver[VitalSignTypes.SNS_INDEX] = value => new VitalSignSNSIndex(Number(value));
vitalSignsResolver[VitalSignTypes.SNS_ZONE] = value => new VitalSignSNSZone(Number(value));
vitalSignsResolver[VitalSignTypes.WELLNESS_INDEX] = value => new VitalSignWellnessIndex(Number(value));
vitalSignsResolver[VitalSignTypes.WELLNESS_LEVEL] = value => new VitalSignWellnessLevel(Number(value));
vitalSignsResolver[VitalSignTypes.LFHF] = value => new VitalSignLFHF(Number(value));
vitalSignsResolver[VitalSignTypes.HEMOGLOBIN] = value => new VitalSignHemoglobin(Number(value));
vitalSignsResolver[VitalSignTypes.HEMOGLOBIN_A1C] = value => new VitalSignHemoglobinA1C(Number(value));
export const BridgeVitalSignsFactory = {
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
    return new VitalSignsResults(vitalSigns);
  }
};
//# sourceMappingURL=BridgeVitalSignsFactory.js.map