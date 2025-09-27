import { PPGDevice, PPGDeviceType } from "../ppg_device";
export declare const usePPGDeviceScanner: (deviceType: PPGDeviceType) => {
    startScan: (timeoutDuration?: number) => Promise<void>;
    stopScan: () => void;
    isScanning: boolean | undefined;
    discoveredPPGDevice: PPGDevice | undefined;
};
//# sourceMappingURL=UsePPGDeviceScanner.d.ts.map