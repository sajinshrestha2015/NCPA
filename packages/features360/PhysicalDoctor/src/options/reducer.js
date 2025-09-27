import { myTypes } from "./adaptor";

import { persistReducer } from "redux-persist";
import storage from "@react-native-async-storage/async-storage";

export const initialState = {
  isFirstTimeAccess: true,
  isFetching: false,
  isError: false,
  response: { data: [], metadata: { itemCount: 0, last_updated: 0 } },
  prevMedicalResponse: {
    data: [],
    metadata: { itemCount: 0, last_updated: 0 },
  },
  specialMedicalResponse: {
    data: [],
    metadata: { itemCount: 0, last_updated: 0 },
  },
  prevMedicalOrgResponse: {
    data: [],
    metadata: { itemCount: 0, last_updated: 0 },
  },
  allMedicalOrgResponse: {
    data: [],
    metadata: { itemCount: 0, last_updated: 0 },
  },
  doctorListResponse: {
    data: [],
    metadata: { itemCount: 0, last_updated: 0 },
  },
  isDateInfoCardShown: true,
  formData: {
    patientType: "Myself",
    medicalConcern: {},
    medicalInstitution: {},
    doctor: {},
    patientName: "",
    patientNumber: "",
    contactEmail: "",
    contactName: "",
    contactNumber: "",
    samePatientInfo: false,
    symptom: "",
    medicalTestFiles: [],
    preferredDate: "",
  },
};

export const Reducer = (state = initialState, action) => {
  switch (action.type) {
    case myTypes.GET_COMMON_HEALTH_CONCERNS.REQUEST:
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case myTypes.GET_COMMON_HEALTH_CONCERNS.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        response: action.payload,
      };
    }
    case myTypes.GET_COMMON_HEALTH_CONCERNS.FAIL: {
      return {
        ...state,
        isFetching: false,
        isError: action?.payload,
      };
    }
    case myTypes.GET_PREV_MEDICAL_CONCERNS.REQUEST:
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case myTypes.GET_PREV_MEDICAL_CONCERNS.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        prevMedicalResponse: action.payload,
      };
    }
    case myTypes.GET_PREV_MEDICAL_CONCERNS.FAIL: {
      return {
        ...state,
        isFetching: false,
        isError: action?.payload,
      };
    }
    case myTypes.GET_SPECIALITY_MEDICAL_CONCERNS.REQUEST:
      return {
        ...state,
        isFetching: false,
        isError: false,
      };
    case myTypes.GET_SPECIALITY_MEDICAL_CONCERNS.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        specialMedicalResponse: action.payload,
      };
    }
    case myTypes.GET_SPECIALITY_MEDICAL_CONCERNS.FAIL: {
      return {
        ...state,
        isFetching: false,
        isError: action?.payload,
      };
    }
    case myTypes.SET_FIRST_TIME_ACCESS: {
      return {
        ...state,
        isFirstTimeAccess: false,
      };
    }
    case myTypes.GET_PREV_MEDICAL_INSTITUTION_LIST.REQUEST:
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case myTypes.GET_PREV_MEDICAL_INSTITUTION_LIST.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        prevMedicalOrgResponse: action.payload,
      };
    }
    case myTypes.GET_PREV_MEDICAL_INSTITUTION_LIST.FAIL: {
      return {
        ...state,
        isFetching: false,
        isError: action?.payload,
        prevMedicalOrgResponse: [],
      };
    }
    case myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST.REQUEST:
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        allMedicalOrgResponse: action.payload,
      };
    }
    case myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST.FAIL: {
      return {
        ...state,
        isFetching: false,
        isError: action?.payload,
        allMedicalOrgResponse: [],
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
    case myTypes.SET_PHYSICAL_DOCTOR_FORM_DATA: {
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
    case myTypes.RESET_PHYSICAL_DOCTOR_FORM_DATA: {
      return {
        ...state,
        isDateInfoCardShown: true,
        formData: {
          patientType: "Myself",
          medicalConcern: {},
          medicalInstitution: {},
          doctor: {},
          patientName: "",
          patientNumber: "",
          contactEmail: "",
          contactName: "",
          contactNumber: "",
          samePatientInfo: false,
          symptom: "",
          medicalTestFiles: [],
          preferredDate: "",
        },
      };
    }
    default:
      return state;
  }
};

const persistConfig = {
  key: "physicalDoctor",
  storage,
  whitelist: ["isFirstTimeAccess"],
};

export const PhysicalDoctorReducer = persistReducer(persistConfig, Reducer);
