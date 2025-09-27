export class VitalSignsResults {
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
//# sourceMappingURL=VitalSignsResults.js.map