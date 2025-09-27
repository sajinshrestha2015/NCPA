import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";
export class VitalSignMeanRRI extends VitalSignBase {
  constructor(value) {
    let confidence = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    super(VitalSignTypes.MEAN_RRI, value);
    this.confidence = confidence;
  }
}
//# sourceMappingURL=VitalSignMeanRRI.js.map