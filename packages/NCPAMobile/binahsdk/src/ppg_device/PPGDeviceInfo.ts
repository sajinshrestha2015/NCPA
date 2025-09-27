import { PPGDeviceType } from "./PPGDeviceType";


export type PPGDeviceInfo = {
    deviceType: PPGDeviceType;
    deviceId: string;
    version: string;
}