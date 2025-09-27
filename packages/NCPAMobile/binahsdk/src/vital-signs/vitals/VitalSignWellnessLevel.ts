import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";
import type { WellnessLevel } from "./WellnessLevel";

export class VitalSignWellnessLevel extends VitalSignBase<WellnessLevel> {
        
    constructor(value: WellnessLevel) {
        super(VitalSignTypes.WELLNESS_LEVEL, value);
    }
}