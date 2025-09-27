import { VitalSignTypes } from "../VitalSignTypes";
import type { StressLevel } from "./StressLevel";
import { VitalSignBase } from "./VitalSignBase";

export class VitalSignStressLevel extends VitalSignBase<StressLevel> {
        
    constructor(value: StressLevel) {
        super(VitalSignTypes.STRESS_LEVEL, value);
    }
}