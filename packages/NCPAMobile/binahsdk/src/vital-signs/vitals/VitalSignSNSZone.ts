import { VitalSignTypes } from "../VitalSignTypes";
import type { SNSZone } from "./SNSZone";
import { VitalSignBase } from "./VitalSignBase";

export class VitalSignSNSZone extends VitalSignBase<SNSZone> {
        
    constructor(value: SNSZone) {
        super(VitalSignTypes.SNS_ZONE, value);
    }
}