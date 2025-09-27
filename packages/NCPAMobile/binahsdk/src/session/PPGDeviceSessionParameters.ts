import { SubjectDemographic } from "./SubjectDemographic"

export type PPGDeviceSessionParameters = {
    deviceId: string,
    subjectDemographic?: SubjectDemographic
}