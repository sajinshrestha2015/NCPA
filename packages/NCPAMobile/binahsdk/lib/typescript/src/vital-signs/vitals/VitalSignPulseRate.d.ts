import type { VitalSignConfidence } from "../VitalSignConfidence";
import { VitalSignBase } from "./VitalSignBase";
export declare class VitalSignPulseRate extends VitalSignBase<number> {
    readonly confidence: VitalSignConfidence | null;
    constructor(value: number, confidence?: VitalSignConfidence | null);
}
//# sourceMappingURL=VitalSignPulseRate.d.ts.map