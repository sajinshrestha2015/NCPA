import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";

export class VitalSignStressIndex extends VitalSignBase<number> {
        
    constructor(value: number) {
        super(VitalSignTypes.STRESS_INDEX, value);
    }
}