import { PPGDevice } from "./PPGDevice";
import { PPGDeviceType } from "./PPGDeviceType";
export declare class PPGDeviceScanner {
    private deviceType;
    private scannerId;
    private onPPGDeviceDiscovered?;
    private onPPGDeviceScanFinished?;
    constructor(ppgDeviceType: PPGDeviceType);
    start(timeout: number | undefined, onPPGDeviceDiscovered: (ppgDevice: PPGDevice) => void, onPPGDeviceScanFinished: () => void): Promise<void>;
    stop(): Promise<void>;
}
//# sourceMappingURL=PPGDeviceScanner.d.ts.map