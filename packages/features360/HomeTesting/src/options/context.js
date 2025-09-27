import { useReducerContext } from "@metlife-apac/react-reducers";
import {
  getAllTestLists,
  getAllPreviousTestLists,
  setFirstTimeAccess,
  getAllMedicalInstitutionLists,
  getPreviousMedicalInstitutionLists,
  setMedicalinstitutionInfoCard,
  setDateInfoCard,
  setHomeTestingFormData,
  resetHomeTestingData,
  savePatientInformation,
  getRegionLists,
} from "./adaptor";
import { Reducer, initialState } from "./reducer";

export const STORE_NAME = "DashboardService";

// eslint-disable-next-line react-hooks/rules-of-hooks
export const { Context, Provider } = useReducerContext({
  reducer: Reducer,
  actions: {
    getAllTestLists,
    getAllPreviousTestLists,
    setFirstTimeAccess,
    getAllMedicalInstitutionLists,
    getPreviousMedicalInstitutionLists,
    setMedicalinstitutionInfoCard,
    setDateInfoCard,
    setHomeTestingFormData,
    resetHomeTestingData,
    savePatientInformation,
    getRegionLists,
  },
  initialState: initialState,
  displayName: STORE_NAME,
});
