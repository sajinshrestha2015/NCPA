import type { VitalSignConfidence } from '../VitalSignConfidence';
import type { RRI } from "./RRI";
import { VitalSignBase } from "./VitalSignBase";
export declare class VitalSignRRI extends VitalSignBase<RRI[]> {
    readonly confidence: VitalSignConfidence | null;
    constructor(value: RRI[], confidence?: VitalSignConfidence | null);
}
//# sourceMappingURL=VitalSignRRI.d.ts.map