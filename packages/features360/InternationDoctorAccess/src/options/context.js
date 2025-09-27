import { useReducerContext } from "@metlife-apac/react-reducers";
import {
  setFirstTimeAccess,
  getAllSpeciality,
  setInternationalDoctorFormData,
  getDoctorsList,
  resetInternationalDoctorData,
  saveInternationalDoctorData,
  setDateInfoCard,
} from "./adaptor";
import { Reducer, initialState } from "./reducer";

export const STORE_NAME = "InternationalDoctorReducer";

// eslint-disable-next-line react-hooks/rules-of-hooks
export const { Context, Provider } = useReducerContext({
  reducer: Reducer,
  actions: {
    setFirstTimeAccess,
    getAllSpeciality,
    saveInternationalDoctorData,
    setInternationalDoctorFormData,
    getDoctorsList,
    resetInternationalDoctorData,
    setDateInfoCard,
  },
  initialState: initialState,
  displayName: STORE_NAME,
});
