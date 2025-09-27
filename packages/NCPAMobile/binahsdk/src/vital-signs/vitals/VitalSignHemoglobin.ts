import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";

export class VitalSignHemoglobin extends VitalSignBase<number> {
        
    constructor(value: number) {
        super(VitalSignTypes.HEMOGLOBIN, value);
    }
}