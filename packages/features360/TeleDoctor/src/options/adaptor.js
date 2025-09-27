import { useCallback } from "react";
import { AllActions } from "@metlife-apac/react-context-actions";
import { isEmpty, isArray } from "lodash";
import { createRequestTypes } from "@metlife-apac/react-api";
import { useSelector } from "react-redux";
import Config from "react-native-config";

export const myTypes = Object.freeze({
  GET_ALL_TEST_LIST: createRequestTypes(
    "GET_ALL_TEST_LIST_TELE_DOC_MEDICAL_CONCERN"
  ),
  GET_PREV_TEST_LIST: createRequestTypes(
    "GET_PREV_TEST_LIST_TELE_DOC_MEDICAL_CONCERN"
  ),
  SET_FIRST_TIME_ACCESS: createRequestTypes("SET_FIRST_TIME_ACCESS_TELE_DOC"),
  SET_DATE_INFO_CARD: createRequestTypes("SET_DATE_INFO_CARD_TELE_DOC"),
  SET_TELE_DOCTOR_FORM_DATA: createRequestTypes("SET_TELE_DOCTOR_FORM_DATA"),
  RESET_TELE_DOCTOR: createRequestTypes("RESET_TELE_DOCTOR"),
  CHECK_USER_EXISTS_BY_MOBILE: createRequestTypes(
    "CHECK_USER_EXISTS_BY_MOBILE_TELE_DOC"
  ),

  SAVE_PATIENT_INFORMATION: createRequestTypes(
    "SAVE_PATIENT_INFORMATION_TELE_DOC"
  ),
  GET_PAYMENT_LINK_FROM_TRANSACTION_ID: createRequestTypes(
    "GET_PAYMENT_LINK_FROM_TRANSACTION_ID_TELE_DOC"
  ),
  GET_DOCTORS_LIST: createRequestTypes("GET_DOCTORS_LIST_TELE_DOC"),
});

/**
 * @function getAllTestLists An actions to support context of getAllTestLists and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const getAllTestLists = (dispatch) => {
  const store = useSelector((state) => {
    return { dashboard: state.dashboard };
  });
  return (payload, options) => {
    if (!isEmpty(store?.dashboard?.subscriber?.subscriberId)) {
      const endPoint = "/tele-doctor/medical-concerns";
      AllActions(dispatch, {
        payload,
        options: {
          baseUrl: Config.API_URL,
          method: "get",
          endPoint,
          types: myTypes.GET_ALL_TEST_LIST,
          bearerToken: false,
          restHeader: {},
          ...options,
        },
      });
    }
  };
};

/**
 * @function getAllPreviousTestLists An actions to support context of getAllPreviousTestLists and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const getAllPreviousTestLists = (dispatch) => {
  const store = useSelector((state) => {
    return { dashboard: state.dashboard };
  });
  return (payload, options) => {
    if (!isEmpty(store?.dashboard?.subscriber?.subscriberId)) {
      const endPoint = "/tele-doctor/previous-medical-concerns";
      AllActions(dispatch, {
        payload: {
          ...payload,
          // userName: store?.dashboard?.subscriber?.subscriberId,
        },
        options: {
          baseUrl: Config.API_URL,
          method: "get",
          endPoint,
          types: myTypes.GET_PREV_TEST_LIST,
          bearerToken: false,
          restHeader: {},
          ...options,
        },
      });
    }
  };
};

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

/**
 * @function setTeleDoctorFormData An actions to support context of setTeleDoctorFormData and dispatching actions to context reducers, and internal state handlers
 * @param {dispatch} dispatch
 */
export const setTeleDoctorFormData = (dispatch) => {
  return (payload) => {
    dispatch({
      type: myTypes.SET_TELE_DOCTOR_FORM_DATA,
      payload,
    });
  };
};

/**
 * @function resetTeleDoctorData An actions to support context of resetTeleDoctorData and dispatching actions to context reducers, and internal state handlers
 * @param {dispatch} dispatch
 */
export const resetTeleDoctorData = (dispatch) => {
  return () => {
    dispatch({
      type: myTypes.RESET_TELE_DOCTOR,
    });
  };
};

/**
 * @function saveTeleDoctorData An actions to support context of saveTeleDoctorData and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const saveTeleDoctorData = (dispatch) => {
  const store = useSelector((state) => {
    return { dashboard: state.dashboard };
  });
  return (payload, options) => {
    if (!isEmpty(store?.dashboard?.subscriber?.subscriberId)) {
      const endPoint = "/tele-doctor/v2/order";
      const consultationTime = payload?.consultationTime?.split(" ");

      AllActions(dispatch, {
        payload: {
          ...payload,

          files: isArray(payload?.files)
            ? payload?.files?.map((v) => v?.path)
            : [],
          consultationTime: consultationTime[0],
          patientType: payload.patientType,
          relationship: payload?.relationship,
          userName: store?.dashboard?.subscriber?.subscriberId,
          doctor: payload?.doctor,
          medicalConcern: [payload?.medicalConcernSlug],
          symptom: payload?.symptom,
          preferredDate: payload?.preferredDate,
          patientName: payload?.patientName,
          patientNumber: payload?.patientNumber,
          contactEmail: payload?.contactEmail,
          addressLine1: payload?.addressLine1,
          region: payload?.region,
          contactName: payload?.contactName,
          contactNumber: payload?.contactNumber,
          samePatientInfo: payload?.samePatientInfo,
          total: payload?.total,
          tnc: payload?.TNC,
          fee: payload?.total,
        },
        options: {
          baseUrl: Config.API_URL,
          method: "post",
          endPoint,
          types: myTypes.SAVE_PATIENT_INFORMATION,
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
  const store = useSelector((state) => {
    return { dashboard: state.dashboard };
  });
  return (payload, options) => {
    const endPoint = "/tele-doctor/doctors";
    AllActions(dispatch, {
      payload: {
        // userName: store?.dashboard?.subscriber?.subscriberId,
        medicalConcern: payload?.medicalConcern,
      },
      options: {
        baseUrl: Config.API_URL,
        method: "get",
        endPoint,
        types: myTypes.GET_DOCTORS_LIST,
        bearerToken: false,
        restHeader: {},
        ...options,
      },
    });
  };
};
