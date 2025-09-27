import type { ImageData } from "./images";
import type { VitalSign, VitalSignsResults } from "./vital-signs";
import type { LicenseInfo, SessionEnabledVitalSigns, SessionState } from "./session-info";
import type { ErrorData, WarningData } from "./alerts";
import { PPGDeviceInfo, PPGDeviceBatteryLevel } from "./ppg_device";
export type EventRegistryListener = {
    remove: () => void;
};
export declare const SessionEventsRegistry: {
    registerImages: (onImageData: (imageData: ImageData) => void) => EventRegistryListener;
    registerVitalSigns: (onVitalSign: (vitalSign: VitalSign) => void) => EventRegistryListener;
    registerFinalResults: (onFinalResults: (finalResults: VitalSignsResults) => void) => EventRegistryListener;
    registerWarnings: (onWarning: (warning: WarningData) => void) => EventRegistryListener;
    registerErrors: (onError: (error: ErrorData) => void) => EventRegistryListener;
    registerSessionState: (onSessionState: (state: SessionState) => void) => EventRegistryListener;
    registerLicenseInfo: (onSessionState: (licenseInfo: LicenseInfo) => void) => EventRegistryListener;
    registerEnabledVitalSigns: (onEnabledVitalSigns: (enabledVitalSigns: SessionEnabledVitalSigns) => void) => EventRegistryListener;
    registerPPGDeviceInfo: (onPPGDeviceInfo: (ppgDeviceInfo: PPGDeviceInfo) => void) => EventRegistryListener;
    registerPPGDeviceBatteryLevel: (onPPGDeviceBatteryLevel: (batteryLevel: PPGDeviceBatteryLevel) => void) => EventRegistryListener;
};
//# sourceMappingURL=SessionEventsRegistry.d.ts.map