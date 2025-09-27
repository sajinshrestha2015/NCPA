import { useReducerContext } from "@metlife-apac/react-reducers";
import {
  getAllTestLists,
  getAllPreviousTestLists,
  setFirstTimeAccess,
  getDoctorsList,
  getAllMedicalInstitutionLists,
  getPreviousMedicalInstitutionLists,
  setMedicalinstitutionInfoCard,
  setDateInfoCard,
  setVirtualDoctorFormData,
  resetVirtualDoctorData,
  savePatientInformation,
  saveVirtualDoctorData,
  specialityMedicalConcerns,
} from "./adaptor";
import { Reducer, initialState } from "./reducer";

export const STORE_NAME = "VirtualDoctorReducer";

// eslint-disable-next-line react-hooks/rules-of-hooks
export const { Context, Provider } = useReducerContext({
  reducer: Reducer,
  actions: {
    getAllTestLists,
    getAllPreviousTestLists,
    setFirstTimeAccess,
    getDoctorsList,
    getAllMedicalInstitutionLists,
    getPreviousMedicalInstitutionLists,
    setMedicalinstitutionInfoCard,
    setDateInfoCard,
    setVirtualDoctorFormData,
    resetVirtualDoctorData,
    savePatientInformation,
    saveVirtualDoctorData,
    specialityMedicalConcerns,
  },
  initialState: initialState,
  displayName: STORE_NAME,
});
