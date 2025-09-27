import type { DetectionRect } from "./DetectionRect";
import type { ImageValidity } from "./ImageValidity";
export type ImageData = {
    readonly imageWidth: number;
    readonly imageHeight: number;
    readonly roi?: DetectionRect;
    readonly imageValidity: ImageValidity;
};
//# sourceMappingURL=ImageData.d.ts.map