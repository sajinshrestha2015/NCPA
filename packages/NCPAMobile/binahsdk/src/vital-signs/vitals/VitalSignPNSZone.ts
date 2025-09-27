import { VitalSignTypes } from "../VitalSignTypes";
import type { PNSZone } from "./PNSZone";
import { VitalSignBase } from "./VitalSignBase";

export class VitalSignPNSZone extends VitalSignBase<PNSZone> {
        
    constructor(value: PNSZone) {
        super(VitalSignTypes.PNS_ZONE, value);
    }
}