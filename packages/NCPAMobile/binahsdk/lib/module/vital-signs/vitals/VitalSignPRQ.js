import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";
export class VitalSignPRQ extends VitalSignBase {
  constructor(value) {
    let confidence = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    super(VitalSignTypes.PRQ, value);
    this.confidence = confidence;
  }
}
//# sourceMappingURL=VitalSignPRQ.js.map