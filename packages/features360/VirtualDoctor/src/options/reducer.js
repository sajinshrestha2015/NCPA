import { myTypes } from "./adaptor";

import { persistReducer } from "redux-persist";
import storage from "@react-native-async-storage/async-storage";

export const initialState = {
  isFirstTimeAccess: true,
  isFetching: false,
  isError: false,
  response: { data: [], metadata: { itemCount: 0, last_updated: 0 } },
  prevTestResponse: { data: [], metadata: { itemCount: 0, last_updated: 0 } },
  allMedicalInstitutionResponse: {
    data: [],
    metadata: { itemCount: 0, last_updated: 0 },
  },
  specialMedicalResponse: {
    data: [],
    metadata: { itemCount: 0, last_updated: 0 },
  },
  prevMedicalInstitutionResponse: {
    data: [],
    metadata: { itemCount: 0, last_updated: 0 },
  },
  isInfoCardShown: true,
  isDateInfoCardShown: true,
  doctorListResponse: {
    data: [],
    metadata: { itemCount: 0, last_updated: 0 },
  },
  formData: {
    medicalTestSlug: [],
    patientName: "",
    patientNumber: "",
    contactEmail: "",
    addressLine1: "",
    addressLine2: "",
    region: "",
    postCode: "",
    contactName: "",
    contactNumber: "",
    samePatientInfo: false,
    medicalInstitutionSlug: [],
    preferredDate: "",
    testFees: 0,
    deliveryFees: 0,
    total: 0,
    TNC: true,
    insideRingroad: false,
  },
};

export const Reducer = (state = initialState, action) => {
  switch (action.type) {
    case myTypes.GET_ALL_TEST_LIST.REQUEST:
      return { ...state, isFetching: true, isError: false };
    case myTypes.GET_ALL_TEST_LIST.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        response: action.payload,
      };
    }
    case myTypes.GET_ALL_TEST_LIST.FAIL: {
      return { ...state, isFetching: false, isError: action?.payload };
    }

    case myTypes.GET_SPECIALITY_MEDICAL_CONCERNS.REQUEST:
      return { ...state, isFetching: true, isError: false };
    case myTypes.GET_SPECIALITY_MEDICAL_CONCERNS.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        specialMedicalResponse: action.payload,
      };
    }
    case myTypes.GET_SPECIALITY_MEDICAL_CONCERNS.FAIL: {
      return { ...state, isFetching: false, isError: action?.payload };
    }
    case myTypes.GET_PREV_TEST_LIST.REQUEST:
      return { ...state, isFetching: true, isError: false };
    case myTypes.GET_PREV_TEST_LIST.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        prevTestResponse: action.payload,
      };
    }
    case myTypes.GET_PREV_TEST_LIST.FAIL: {
      return { ...state, isFetching: false, isError: action?.payload };
    }

    case myTypes.SET_FIRST_TIME_ACCESS: {
      return { ...state, isFirstTimeAccess: false };
    }
    case myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST.REQUEST:
      return { ...state, isFetching: true, isError: false };
    case myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        allMedicalInstitutionResponse: action.payload,
      };
    }
    case myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST.FAIL: {
      return { ...state, isFetching: false, isError: action?.payload };
    }
    case myTypes.GET_PREV_MEDICAL_INSTITUTION_LIST.REQUEST:
      return { ...state, isFetching: true, isError: false };
    case myTypes.GET_PREV_MEDICAL_INSTITUTION_LIST.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        prevMedicalInstitutionResponse: action.payload,
      };
    }
    case myTypes.GET_PREV_MEDICAL_INSTITUTION_LIST.FAIL: {
      return { ...state, isFetching: false, isError: action?.payload };
    }
    case myTypes.SET_MEDICAL_INSTITUTION_INFO_CARD: {
      return { ...state, isInfoCardShown: false };
    }
    case myTypes.SET_VIRTUAL_DOCTOR_FORM_DATA: {
      return { ...state, formData: action?.payload };
    }
    case myTypes.SET_DATE_INFO_CARD: {
      return { ...state, isDateInfoCardShown: false };
    }
    case myTypes.RESET_VIRTUAL_DOCTOR: {
      return {
        ...state,
        isInfoCardShown: true,
        isDateInfoCardShown: true,
        formData: {
          medicalTestSlug: [],
          patientName: "",
          patientNumber: "",
          contactEmail: "",
          addressLine1: "",
          addressLine2: "",
          region: "",
          postCode: "",
          contactName: "",
          contactNumber: "",
          samePatientInfo: false,
          medicalInstitutionSlug: [],
          preferredDate: "",
          testFees: 0,
          deliveryFees: 0,
          total: 0,
          TNC: true,
          insideRingroad: false,
        },
      };
    }
    case myTypes.GET_VIRTUAL_DOCTORS_LIST.REQUEST:
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case myTypes.GET_VIRTUAL_DOCTORS_LIST.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        doctorListResponse: action.payload,
      };
    }
    case myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST.FAIL: {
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
  key: "virtualDoctor",
  storage,
  whitelist: ["isFirstTimeAccess"],
};

export const VirtualDoctorReducer = persistReducer(persistConfig, Reducer);
