import { HealthMonitorException } from "../alerts";
import type { SessionState } from "../session-info/SessionState";
import { NativeModules } from "react-native";

const BinahReactNativeSDK = NativeModules.BinahReactNativeSDK

export class Session {
    
    public async start(measurementDuration: number) {
        try {
            await BinahReactNativeSDK.start(measurementDuration);
        } catch (error: any) {
            throw new HealthMonitorException(error.message, parseInt(error.code))
        }
    }

    public async stop() {
        try {
            await BinahReactNativeSDK.stop();
        } catch (error: any) {
            throw new HealthMonitorException(error.message, parseInt(error.code))
        }
    }

    public async terminate() {
        await BinahReactNativeSDK.terminate();
    }

    public getSessionState(): SessionState {
        return BinahReactNativeSDK.getSessionState();
    }
}



