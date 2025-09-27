import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";

export class VitalSignPNSIndex extends VitalSignBase<number> {
        
    constructor(value: number) {
        super(VitalSignTypes.PNS_INDEX, value);
    }
}