import type { VitalSign } from "./VitalSign";

export class VitalSignBase<T> implements VitalSign {
    
    readonly type: number;
    readonly value: T;

    constructor(type: number, value: T) {
        this.type = type;
        this.value = value;
    }
}