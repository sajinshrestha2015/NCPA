import type { VitalSignConfidence } from '../VitalSignConfidence';
import { VitalSignBase } from "./VitalSignBase";
export declare class VitalSignSDNN extends VitalSignBase<number> {
    readonly confidence: VitalSignConfidence | null;
    constructor(value: number, confidence?: VitalSignConfidence | null);
}
//# sourceMappingURL=VitalSignSDNN.d.ts.map