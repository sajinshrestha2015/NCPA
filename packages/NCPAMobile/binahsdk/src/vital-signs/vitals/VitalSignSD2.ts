import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";

export class VitalSignSD2 extends VitalSignBase<number> {
        
    constructor(value: number) {
        super(VitalSignTypes.SD2, value);
    }
}