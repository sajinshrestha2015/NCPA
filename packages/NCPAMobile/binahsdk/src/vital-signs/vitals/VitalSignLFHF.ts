import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";

export class VitalSignLFHF extends VitalSignBase<number> {
        
    constructor(value: number) {
        super(VitalSignTypes.LFHF, value);
    }
}