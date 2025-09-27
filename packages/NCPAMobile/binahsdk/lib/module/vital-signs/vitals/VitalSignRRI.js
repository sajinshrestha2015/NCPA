import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";
export class VitalSignRRI extends VitalSignBase {
  constructor(value) {
    let confidence = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    super(VitalSignTypes.RRI, value);
    this.confidence = confidence;
  }
}
//# sourceMappingURL=VitalSignRRI.js.map