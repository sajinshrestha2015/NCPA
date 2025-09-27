import { AllActions } from "@metlife-apac/react-context-actions";
import { createRequestTypes } from "@metlife-apac/react-api";

import { useAuth } from "@metlife-apac/react-hooks";
import Config from "react-native-config";
import { useSelector } from "react-redux";
import { isEmpty, isArray } from "lodash";
const baseUrl = Config.API_URL;

export const myTypes = Object.freeze({
  SET_FIRST_TIME_ACCESS: createRequestTypes("SET_FIRST_TIME_ACCESS"),
  GET_ALL_SPECIALITY: createRequestTypes("GET_ALL_SPECIALITY"),
  SET_INTERNATIONAL_DOCTOR_FORM_DATA: createRequestTypes(
    "SET_INTERNATIONAL_DOCTOR_FORM_DATA"
  ),
  GET_INTERNATIONAL_DOCTORS_LIST: createRequestTypes(
    "GET_INTERNATIONAL_DOCTORS_LIST"
  ),
  SAVE_PATIENT_INFORMATION_INTERNATIONAL_DOC: createRequestTypes(
    "SAVE_PATIENT_INFORMATION_INTERNATIONAL_DOC"
  ),
  RESET_INTERNATIONAL_DOCTOR: createRequestTypes("RESET_INTERNATIONAL_DOCTOR"),
  SET_DATE_INFO_CARD: createRequestTypes("SET_DATE_INFO_CARD"),
});

/**
 * @function setFirstTimeAccess An actions to support context of setFirstTimeAccess and dispatching actions to context reducers, and internal state handlers
 * @param {dispatch} dispatch
 */
export const setFirstTimeAccess = (dispatch) => {
  return () => {
    dispatch({
      type: myTypes.SET_FIRST_TIME_ACCESS,
    });
  };
};

/**
 * @function getAllSpeciality An actions to support context of getAllSpeciality and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const getAllSpeciality = (dispatch) => {
  return (payload, options) => {
    const endPoint = "/international-doctor/medical-concerns/common";
    AllActions(dispatch, {
      payload,
      options: {
        baseUrl,
        method: "get",
        endPoint,
        types: myTypes.GET_ALL_SPECIALITY,
        bearerToken: false,
        restHeader: {},
        ...options,
      },
    });
  };
};

/**
 * @function setInternationalDoctorFormData An actions to support context of setInternationalDoctorFormData and dispatching actions to context reducers, and internal state handlers
 * @param {dispatch} dispatch
 */
export const setInternationalDoctorFormData = (dispatch) => {
  return (payload) => {
    dispatch({
      type: myTypes.SET_INTERNATIONAL_DOCTOR_FORM_DATA,
      payload,
    });
  };
};

/**
 * @function saveInternationalDoctorData An actions to support context of saveInternationalDoctorData and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const saveInternationalDoctorData = (dispatch) => {
  const store = useSelector((state) => {
    return { dashboard: state.dashboard };
  });
  return (payload, options) => {
    if (!isEmpty(store?.dashboard?.subscriber?.subscriberId)) {
      const endPoint = "/international-doctor/order";
      const consultationTime = payload?.consultationTime?.split(" ");
      AllActions(dispatch, {
        payload: {
          ...payload,
          patientType: payload?.patientType,
          // relationship: payload?.relationship,
          userName: store?.dashboard?.subscriber?.subscriberId,
          doctor: payload?.doctor,
          medicalConcern: payload?.medicalConcernSlug,
          symptom: payload?.symptom,
          preferredDate: payload?.preferredDate,
          consultationTime: consultationTime[0],
          patientName: payload?.patientName,
          patientNumber: payload?.patientNumber,
          contactEmail: payload?.contactEmail,
          addressLine1: payload?.addressLine1,
          // region: payload?.region,
          contactName: payload?.contactName,
          contactNumber: payload?.contactNumber,
          samePatientInfo: payload?.samePatientInfo,
          total: payload?.total,
          tnc: payload?.TNC,
          fee: payload?.total,
          files: isArray(payload?.files)
            ? payload?.files?.map((v) => v?.path)
            : [],
        },
        options: {
          baseUrl: Config.API_URL,
          method: "post",
          endPoint,
          types: myTypes.SAVE_PATIENT_INFORMATION_INTERNATIONAL_DOC,
          bearerToken: false,
          restHeader: {},
          ...options,
        },
      });
    }
  };
};

/**
 * @function getDoctorsList An actions to support context of getDoctorsList and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const getDoctorsList = (dispatch) => {
  const { profile } = useAuth();
  const userName = profile?.userName || "";

  return (payload, options) => {
    const endPoint = "/international-doctor/doctors";
    AllActions(dispatch, {
      payload: {
        ...payload,
        // userName
      },
      options: {
        baseUrl,
        method: "get",
        endPoint,
        types: myTypes.GET_INTERNATIONAL_DOCTORS_LIST,
        bearerToken: false,
        restHeader: {},
        ...options,
      },
    });
  };
};

/**
 * @function resetInternationalDoctorData An actions to support context of resetInternationalDoctorData and dispatching actions to context reducers, and internal state handlers
 * @param {dispatch} dispatch
 */
export const resetInternationalDoctorData = (dispatch) => {
  return () => {
    dispatch({
      type: myTypes.RESET_INTERNATIONAL_DOCTOR,
    });
  };
};

/**
 * @function setDateInfoCard An actions to support context of setDateInfoCard and dispatching actions to context reducers, and internal state handlers
 * @param {dispatch} dispatch
 */
export const setDateInfoCard = (dispatch) => {
  return () => {
    dispatch({
      type: myTypes.SET_DATE_INFO_CARD,
    });
  };
};
