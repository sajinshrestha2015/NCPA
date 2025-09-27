import { myTypes } from "./adaptor";

import { persistReducer } from "redux-persist";
import storage from "@react-native-async-storage/async-storage";

export const initialState = {
  isFirstTimeAccess: true,
  isFetching: false,
  isError: false,
  isDateInfoCardShown: true,
  doctorListResponse: {
    data: [],
    metadata: { itemCount: 0, last_updated: 0 },
  },
  formData: {
    medicalConcern: {},
    patientName: "",
    patientNumber: "",
    contactEmail: "",
    contactName: "",
    contactNumber: "",
    contactEmail1: "",
    samePatientInfo: false,
    preferredDate: "",
    symptom: "",
    files: [],
    fee: 0,
    total: 0,
    tnc: true,
  },
};

export const Reducer = (state = initialState, action) => {
  switch (action.type) {
    case myTypes.SET_FIRST_TIME_ACCESS: {
      return {
        ...state,
        isFirstTimeAccess: false,
      };
    }
    case myTypes.SET_INTERNATIONAL_DOCTOR_FORM_DATA: {
      return {
        ...state,
        formData: action?.payload,
      };
    }
    case myTypes.RESET_INTERNATIONAL_DOCTOR: {
      return {
        ...state,
        isDateInfoCardShown: true,
        formData: {
          medicalConcern: {},
          patientName: "",
          patientNumber: "",
          contactEmail: "",
          contactName: "",
          contactNumber: "",
          contactEmail1: "",
          samePatientInfo: false,
          preferredDate: "",
          symptom: "",
          files: [],
          fee: 0,
          total: 0,
          tnc: true,
        },
      };
    }
    case myTypes.SET_DATE_INFO_CARD: {
      return {
        ...state,
        isDateInfoCardShown: false,
      };
    }
    case myTypes.GET_INTERNATIONAL_DOCTORS_LIST.REQUEST:
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case myTypes.GET_INTERNATIONAL_DOCTORS_LIST.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        doctorListResponse: action.payload,
      };
    }
    case myTypes.GET_INTERNATIONAL_DOCTORS_LIST.FAIL: {
      return {
        ...state,
        isFetching: false,
        isError: action?.payload,
      };
    }
    default:
      return state;
  }
};

const persistConfig = {
  key: "internationalDoctor",
  storage,
  whitelist: ["isFirstTimeAccess"],
};

export const InternationalDoctorReducer = persistReducer(
  persistConfig,
  Reducer
);
