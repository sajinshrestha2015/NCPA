import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";

export class VitalSignRMSSD extends VitalSignBase<number> {
        
    constructor(value: number) {
        super(VitalSignTypes.RMSSD, value);
    }
}