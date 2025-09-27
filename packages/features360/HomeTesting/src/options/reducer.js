import { persistReducer } from "redux-persist";
import storage from "@react-native-async-storage/async-storage";

import { myTypes } from "./adaptor";
import { myTypes as dashboardTypes } from "@metlife-one/dashboard";

export const initialState = {
  nudgeFlag: false,
  isFirstTimeAccess: true,
  isFetching: false,
  isError: false,
  regionResponse: { data: [], metadata: { itemCount: 0, last_updated: 0 } },
  response: { data: [], metadata: { itemCount: 0, last_updated: 0 } },
  prevTestResponse: { data: [], metadata: { itemCount: 0, last_updated: 0 } },
  allMedicalInstitutionResponse: {
    data: [],
    metadata: { itemCount: 0, last_updated: 0 },
  },
  prevMedicalInstitutionResponse: {
    data: [],
    metadata: { itemCount: 0, last_updated: 0 },
  },
  isInfoCardShown: true,
  isDateInfoCardShown: true,
  formData: {
    patientType: "Myself",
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
    case dashboardTypes.SET_SUBSCRIBER_ID:
      return {
        ...state,
        prevMedicalInstitutionResponse: {
          data: [],
          metadata: { itemCount: 0, last_updated: 0 },
        },
        prevTestResponse: {
          data: [],
          metadata: { itemCount: 0, last_updated: 0 },
        },
      };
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
      return {
        ...state,
        isFetching: false,
        isError: action?.payload,
      };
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
      return {
        ...state,
        isFetching: false,
        isError: action?.payload,
      };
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
      return {
        ...state,
        isFetching: false,
        isError: action?.payload,
        allMedicalInstitutionResponse: [],
      };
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
      return {
        ...state,
        isFetching: false,
        isError: action?.payload,
        prevMedicalInstitutionResponse: [],
      };
    }
    case myTypes.SET_MEDICAL_INSTITUTION_INFO_CARD: {
      return { ...state, isInfoCardShown: false };
    }
    case myTypes.SET_HOME_TESTING_FORM_DATA: {
      return { ...state, formData: action?.payload };
    }
    case myTypes.SET_DATE_INFO_CARD: {
      return { ...state, isDateInfoCardShown: false };
    }
    case myTypes.RESET_HOME_TESTING: {
      return {
        ...state,
        isInfoCardShown: true,
        isDateInfoCardShown: true,
        formData: {
          patientType: "Myself",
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
    case myTypes.GET_REGION_LIST.REQUEST:
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case myTypes.GET_REGION_LIST.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        regionResponse: action.payload,
      };
    }
    case myTypes.GET_REGION_LIST.FAIL: {
      return {
        ...state,
        isFetching: false,
        isError: action?.payload,
      };
    }

    case "NUDGE_FLAG_ENABLED": {
      return {
        ...state,
        nudgeFlag: true,
      };
    }
    case "NUDGE_FLAG_DISABLED": {
      return {
        ...state,
        nudgeFlag: false,
      };
    }
    default:
      return state;
  }
};
const persistConfig = {
  key: "homeTesting",
  storage,
  whitelist: ["isFirstTimeAccess"],
};

export const HomeTestingReducer = persistReducer(persistConfig, Reducer);
