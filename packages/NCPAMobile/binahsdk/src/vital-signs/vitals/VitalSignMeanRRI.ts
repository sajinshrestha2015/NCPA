import type { VitalSignConfidence } from '../VitalSignConfidence';
import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";

export class VitalSignMeanRRI extends VitalSignBase<number> {
    
    readonly confidence: VitalSignConfidence | null;
    
    constructor(value: number, confidence: VitalSignConfidence | null = null) {
        super(VitalSignTypes.MEAN_RRI, value);
        this.confidence = confidence;
    }
}