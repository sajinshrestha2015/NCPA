import { VitalSign } from "./vitals/VitalSign";
export declare class VitalSignsResults {
    readonly results: Map<number, VitalSign>;
    constructor(results: VitalSign[]);
    getResult(vitalSignType: number): VitalSign | undefined;
}
//# sourceMappingURL=VitalSignsResults.d.ts.map