

export class EnabledVitalSigns {

    private readonly enabledVitalSigns: number;

    constructor(enabledVitalSigns: number) {
        this.enabledVitalSigns = enabledVitalSigns;
    }

    public isEnabled(vitalSignType: number) {
        return (this.enabledVitalSigns & vitalSignType) > 0;
    }

}