import { useReducerContext } from "@metlife-apac/react-reducers";
import {
  getAllTestLists,
  getAllPreviousTestLists,
  setFirstTimeAccess,
  setDateInfoCard,
  setTeleDoctorFormData,
  resetTeleDoctorData,
  saveTeleDoctorData,
  getDoctorsList,
} from "./adaptor";
import { Reducer, initialState } from "./reducer";

export const STORE_NAME = "TeleDoctorService";

// eslint-disable-next-line react-hooks/rules-of-hooks
export const { Context, Provider } = useReducerContext({
  reducer: Reducer,
  actions: {
    getAllTestLists,
    getAllPreviousTestLists,
    setFirstTimeAccess,
    setDateInfoCard,
    setTeleDoctorFormData,
    resetTeleDoctorData,
    saveTeleDoctorData,
    getDoctorsList,
  },
  initialState: initialState,
  displayName: STORE_NAME,
});
