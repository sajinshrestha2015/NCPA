import type { VitalSignConfidence } from '../VitalSignConfidence';
import { VitalSignBase } from "./VitalSignBase";
export declare class VitalSignMeanRRI extends VitalSignBase<number> {
    readonly confidence: VitalSignConfidence | null;
    constructor(value: number, confidence?: VitalSignConfidence | null);
}
//# sourceMappingURL=VitalSignMeanRRI.d.ts.map