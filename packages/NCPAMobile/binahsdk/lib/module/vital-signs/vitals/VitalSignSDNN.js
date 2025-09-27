import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";
export class VitalSignSDNN extends VitalSignBase {
  constructor(value) {
    let confidence = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    super(VitalSignTypes.SDNN, value);
    this.confidence = confidence;
  }
}
//# sourceMappingURL=VitalSignSDNN.js.map