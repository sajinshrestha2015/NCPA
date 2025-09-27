import type { LicenseDetails } from "./LicenseDetails";
import { Session } from "./Session";
import type { FaceSessionParameters } from "./FaceSessionParameters";
import { PPGDeviceSessionParameters } from "./PPGDeviceSessionParameters";
export declare const SessionBuilder: {
    faceSession: (licenseDetails: LicenseDetails, parameters?: FaceSessionParameters, options?: Record<string, any>) => Promise<Session>;
    /**
     * @deprecated Will be removed in future versions of the SDK
     */
    fingerSession: (licenseDetails: LicenseDetails, options?: Record<string, any>) => Promise<Session>;
    polarSession: (licenseDetails: LicenseDetails, parameters: PPGDeviceSessionParameters, options?: Record<string, any>) => Promise<Session>;
};
//# sourceMappingURL=SessionBuilder.d.ts.map