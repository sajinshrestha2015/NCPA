import { myTypes } from "./adaptor";

import { persistReducer } from "redux-persist";
import storage from "@react-native-async-storage/async-storage";

export const initialState = {
  isFirstTimeAccess: true,
  isFetching: false,
  isError: false,
  response: { data: [], metadata: { itemCount: 0, last_updated: 0 } },
  prevTestResponse: { data: [], metadata: { itemCount: 0, last_updated: 0 } },
  isDateInfoCardShown: true,
  doctorListResponse: {
    data: [],
    metadata: { itemCount: 0, last_updated: 0 },
  },
  formData: {
    patientType: "Myself",
    medicalConcern: {},
    patientName: "",
    patientNumber: "",
    contactEmail: "",
    contactName: "",
    contactNumber: "",
    samePatientInfo: false,
    relationship: "",
    preferredDate: "",
    total: 0,
    TNC: true,
    doctor: {},
    symptom: "",
  },
};

export const Reducer = (state = initialState, action) => {
  switch (action.type) {
    case myTypes.GET_ALL_TEST_LIST.REQUEST:
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case myTypes.GET_ALL_TEST_LIST.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        response: action.payload,
      };
    }
    case myTypes.GET_ALL_TEST_LIST.FAIL: {
      return {
        ...state,
        isFetching: false,
        isError: action?.payload,
      };
    }
    case myTypes.GET_PREV_TEST_LIST.REQUEST:
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case myTypes.GET_PREV_TEST_LIST.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        prevTestResponse: action.payload,
      };
    }
    case myTypes.GET_PREV_TEST_LIST.FAIL: {
      return {
        ...state,
        isFetching: false,
        isError: action?.payload,
      };
    }
    case myTypes.GET_DOCTORS_LIST.REQUEST:
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case myTypes.GET_DOCTORS_LIST.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        doctorListResponse: action.payload,
      };
    }
    case myTypes.GET_DOCTORS_LIST.FAIL: {
      return {
        ...state,
        isFetching: false,
        isError: action?.payload,
        doctorListResponse: [],
      };
    }
    case myTypes.SET_FIRST_TIME_ACCESS: {
      return {
        ...state,
        isFirstTimeAccess: false,
      };
    }
    case myTypes.SET_TELE_DOCTOR_FORM_DATA: {
      return {
        ...state,
        formData: action?.payload,
      };
    }
    case myTypes.SET_DATE_INFO_CARD: {
      return {
        ...state,
        isDateInfoCardShown: false,
      };
    }
    case myTypes.RESET_TELE_DOCTOR: {
      return {
        ...state,
        isDateInfoCardShown: true,
        formData: {
          patientType: "Myself",
          medicalConcern: {},
          patientName: "",
          patientNumber: "",
          contactEmail: "",
          contactName: "",
          contactNumber: "",
          samePatientInfo: false,
          relationship: "",
          preferredDate: "",
          total: 0,
          TNC: true,
          doctor: {},
          symptom: "",
        },
      };
    }
    default:
      return state;
  }
};

const persistConfig = {
  key: "teleDoctor",
  storage,
  whitelist: ["isFirstTimeAccess"],
};

export const TeleDoctorReducer = persistReducer(persistConfig, Reducer);
