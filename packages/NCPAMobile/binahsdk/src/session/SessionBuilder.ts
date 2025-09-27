import { NativeModules } from "react-native";
import type { LicenseDetails } from "./LicenseDetails";
import { Session } from "./Session";
import { MeasurementMode } from "./MeasurementMode";
import type { FaceSessionParameters } from "./FaceSessionParameters";
import { HealthMonitorException } from "../alerts";
import { PPGDeviceType } from "../ppg_device/PPGDeviceType";
import { PPGDeviceSessionParameters } from "./PPGDeviceSessionParameters";


const BinahReactNativeSDK = NativeModules.BinahReactNativeSDK

export const SessionBuilder = {
    faceSession: async (licenseDetails: LicenseDetails, parameters?: FaceSessionParameters, options?: Record<string, any>): Promise<Session> => {
        try {
            const session = new Session();
            await BinahReactNativeSDK.createSession({
                measurementMode: MeasurementMode.FACE,
                licenseKey: licenseDetails.licenseKey,
                productId: licenseDetails.productId == "" ? null : licenseDetails.productId, 
                subjectSex: parameters?.subjectDemographic?.sex,
                subjectAge: parameters?.subjectDemographic?.age,
                subjectWeight: parameters?.subjectDemographic?.weight,
                deviceOrientation: parameters?.deviceOrientation,
                imageFormatMode: parameters?.imageFormatMode,
                detectionAlwaysOn: parameters?.detectionAlwaysOn,
                strictMeasurementGuidance: parameters?.strictMeasurementGuidance,
                options: options
            });

            return session;
        } catch (error: any) {
            throw new HealthMonitorException(error.message, parseInt(error.code))
        }
    },
    
    /**
     * @deprecated Will be removed in future versions of the SDK
     */
    fingerSession: async (licenseDetails: LicenseDetails, options?: Record<string, any>): Promise<Session> => {
        try {
            const session = new Session();
            await BinahReactNativeSDK.createSession({
                measurementMode: MeasurementMode.FINGER,
                licenseKey: licenseDetails.licenseKey,
                productId: licenseDetails.productId == "" ? null : licenseDetails.productId,
                options: options
            });

            return session;
        } catch (error: any) {
            throw new HealthMonitorException(error.message, parseInt(error.code))
        }
    },

    polarSession: async (
        licenseDetails: LicenseDetails, 
        parameters: PPGDeviceSessionParameters, 
        options?: Record<string, any>
    ): Promise<Session> => {
        try {
            const session = new Session();
            await BinahReactNativeSDK.createPPGDeviceSession({
                licenseKey: licenseDetails.licenseKey,
                productId: licenseDetails.productId == "" ? null : licenseDetails.productId,
                deviceType: PPGDeviceType.POLAR,
                deviceId: parameters.deviceId,
                subjectSex: parameters?.subjectDemographic?.sex,
                subjectAge: parameters?.subjectDemographic?.age,
                subjectWeight: parameters?.subjectDemographic?.weight,
                options: options
            });

            return session;
        } catch (error: any) {
            throw new HealthMonitorException(error.message, parseInt(error.code))
        }
    }
}