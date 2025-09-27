import { EnabledVitalSigns } from "./EnabledVitalSigns";
export declare class SessionEnabledVitalSigns {
    readonly deviceEnabled: EnabledVitalSigns;
    readonly measurementModeEnabled: EnabledVitalSigns;
    readonly licenseEnabled: EnabledVitalSigns;
    constructor(deviceEnabled: EnabledVitalSigns, measurementModeEnabled: EnabledVitalSigns, licenseEnabled: EnabledVitalSigns);
    isEnabled(vitalSignType: number): boolean;
}
//# sourceMappingURL=SessionEnabledVitalSigns.d.ts.map