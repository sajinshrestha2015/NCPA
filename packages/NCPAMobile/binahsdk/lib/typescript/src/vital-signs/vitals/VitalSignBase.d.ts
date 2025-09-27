import type { VitalSign } from "./VitalSign";
export declare class VitalSignBase<T> implements VitalSign {
    readonly type: number;
    readonly value: T;
    constructor(type: number, value: T);
}
//# sourceMappingURL=VitalSignBase.d.ts.map