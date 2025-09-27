import type { DeviceOrientation } from "./DeviceOrientation";
import { ImageFormatMode } from "./ImageFormatMode";
import type { SubjectDemographic } from "./SubjectDemographic";
export type FaceSessionParameters = {
    subjectDemographic?: SubjectDemographic;
    deviceOrientation?: DeviceOrientation;
    detectionAlwaysOn?: boolean;
    imageFormatMode?: ImageFormatMode;
    strictMeasurementGuidance?: boolean;
};
//# sourceMappingURL=FaceSessionParameters.d.ts.map