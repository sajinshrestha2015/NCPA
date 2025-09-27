import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";
export class VitalSignPulseRate extends VitalSignBase {
  constructor(value) {
    let confidence = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    super(VitalSignTypes.PULSE_RATE, value);
    this.confidence = confidence;
  }
}
//# sourceMappingURL=VitalSignPulseRate.js.map