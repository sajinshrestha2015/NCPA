import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";

export class VitalSignSNSIndex extends VitalSignBase<number> {
        
    constructor(value: number) {
        super(VitalSignTypes.SNS_INDEX, value);
    }
}