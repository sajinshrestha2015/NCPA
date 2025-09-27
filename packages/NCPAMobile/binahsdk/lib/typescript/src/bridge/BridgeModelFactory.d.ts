import { PPGDevice, PPGDeviceBatteryLevel, PPGDeviceInfo } from '../ppg_device';
import type { WarningData, ErrorData } from '../alerts';
import type { ImageData } from '../images';
import { type LicenseInfo, type SessionState, SessionEnabledVitalSigns } from '../session-info';
export declare const BridgeModelFactory: {
    createImageData: (data: object) => ImageData;
    createWarningData: (data: object) => WarningData;
    createErrorData: (data: object) => ErrorData;
    createSessionState: (data: number) => SessionState;
    createLicenseInfo: (data: object) => LicenseInfo;
    createEnabledVitalSigns(data: object): SessionEnabledVitalSigns;
    createPPGDevice: (data: object) => PPGDevice;
    createPPGDeviceInfo: (data: object) => PPGDeviceInfo;
    createPPGDeviceBatteryLevel: (data: object) => PPGDeviceBatteryLevel;
};
//# sourceMappingURL=BridgeModelFactory.d.ts.map