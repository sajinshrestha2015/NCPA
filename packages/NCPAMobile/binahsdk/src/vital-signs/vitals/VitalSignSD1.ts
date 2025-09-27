import { VitalSignTypes } from "../VitalSignTypes";
import { VitalSignBase } from "./VitalSignBase";

export class VitalSignSD1 extends VitalSignBase<number> {
        
    constructor(value: number) {
        super(VitalSignTypes.SD1, value);
    }
}