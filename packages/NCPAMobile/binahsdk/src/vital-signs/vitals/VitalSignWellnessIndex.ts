import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";

export class VitalSignWellnessIndex extends VitalSignBase<number> {
        
    constructor(value: number) {
        super(VitalSignTypes.WELLNESS_INDEX, value);
    }
}