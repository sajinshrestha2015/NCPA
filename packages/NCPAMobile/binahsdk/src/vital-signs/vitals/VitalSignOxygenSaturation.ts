import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";

export class VitalSignOxygenSaturation extends VitalSignBase<number> {
        
    constructor(value: number) {
        super(VitalSignTypes.OXYGEN_SATURATION, value);
    }
}