import { VitalSignTypes } from "../VitalSignTypes";
import type { BloodPressure } from "./BloodPressure";
import { VitalSignBase } from "./VitalSignBase"

export class VitalSignBloodPressure extends VitalSignBase<BloodPressure> {
        
    constructor(value: BloodPressure) {
        super(VitalSignTypes.BLOOD_PRESSURE, value);
    }
}
