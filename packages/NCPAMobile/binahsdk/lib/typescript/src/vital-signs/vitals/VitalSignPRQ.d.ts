import type { VitalSignConfidence } from '../VitalSignConfidence';
import { VitalSignBase } from "./VitalSignBase";
export declare class VitalSignPRQ extends VitalSignBase<number> {
    readonly confidence: VitalSignConfidence | null;
    constructor(value: number, confidence?: VitalSignConfidence | null);
}
//# sourceMappingURL=VitalSignPRQ.d.ts.map