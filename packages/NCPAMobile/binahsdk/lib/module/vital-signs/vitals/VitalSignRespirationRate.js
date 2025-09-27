import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";
export class VitalSignRespirationRate extends VitalSignBase {
  constructor(value) {
    let confidence = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    super(VitalSignTypes.RESPIRATION_RATE, value);
    this.confidence = confidence;
  }
}
//# sourceMappingURL=VitalSignRespirationRate.js.map