import type { VitalSignConfidence } from '../VitalSignConfidence';
import { VitalSignBase } from "./VitalSignBase";
export declare class VitalSignRespirationRate extends VitalSignBase<number> {
    readonly confidence: VitalSignConfidence | null;
    constructor(value: number, confidence?: VitalSignConfidence | null);
}
//# sourceMappingURL=VitalSignRespirationRate.d.ts.map