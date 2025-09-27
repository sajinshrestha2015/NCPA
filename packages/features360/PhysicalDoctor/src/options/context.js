import { useReducerContext } from "@metlife-apac/react-reducers";
import {
  getCommonHealthConcerns,
  specialityMedicalConcerns,
  getAllPreviousMedicalConcerns,
  setFirstTimeAccess,
  getPreviousSelectedMedicalInstitution,
  getAllSelectedMedicalInstitution,
  setPhysicalDoctorFormData,
  resetPhysicalDoctorFormData,
  getRegionsByMedicalConcern,
  getDoctorsList,
  savePhysicalDoctorData,
  setDateInfoCard,
} from "./adaptor";
import { Reducer, initialState } from "./reducer";

export const STORE_NAME = "PhysicalDoctorService";

// eslint-disable-next-line react-hooks/rules-of-hooks
export const { Context, Provider } = useReducerContext({
  reducer: Reducer,
  actions: {
    getCommonHealthConcerns,
    specialityMedicalConcerns,
    getAllPreviousMedicalConcerns,
    setFirstTimeAccess,
    getPreviousSelectedMedicalInstitution,
    getAllSelectedMedicalInstitution,
    setPhysicalDoctorFormData,
    resetPhysicalDoctorFormData,
    getRegionsByMedicalConcern,
    getDoctorsList,
    savePhysicalDoctorData,
    setDateInfoCard,
  },
  initialState: initialState,
  displayName: STORE_NAME,
});
