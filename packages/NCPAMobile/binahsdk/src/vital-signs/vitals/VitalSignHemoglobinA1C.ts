import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";

export class VitalSignHemoglobinA1C extends VitalSignBase<number> {
        
    constructor(value: number) {
        super(VitalSignTypes.HEMOGLOBIN_A1C, value);
    }
}