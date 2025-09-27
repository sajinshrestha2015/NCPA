import type { VitalSignConfidence } from '../VitalSignConfidence';
import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";

export class VitalSignRespirationRate extends VitalSignBase<number> {
    
    readonly confidence: VitalSignConfidence | null;
    
    constructor(value: number, confidence: VitalSignConfidence | null = null) {
        super(VitalSignTypes.RESPIRATION_RATE, value);
        this.confidence = confidence;
    }
}