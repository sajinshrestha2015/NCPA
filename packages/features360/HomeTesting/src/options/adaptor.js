import { useCallback } from "react";
import { AllActions } from "@metlife-apac/react-context-actions";

import { createRequestTypes } from "@metlife-apac/react-api";
import { useSelector } from "react-redux";
import { isEmpty } from "lodash";
import Config from "react-native-config";
const baseUrl = Config.API_URL;

export const myTypes = Object.freeze({
  GET_ALL_TEST_LIST: createRequestTypes("GET_ALL_TEST_LIST"),
  GET_PREV_TEST_LIST: createRequestTypes("GET_PREV_TEST_LIST"),
  SET_FIRST_TIME_ACCESS: createRequestTypes("SET_FIRST_TIME_ACCESS"),
  GET_ALL_MEDICAL_INSTITUTION_LIST: createRequestTypes(
    "GET_ALL_MEDICAL_INSTITUTION_LIST"
  ),
  GET_PREV_MEDICAL_INSTITUTION_LIST: createRequestTypes(
    "GET_PREV_MEDICAL_INSTITUTION_LIST"
  ),
  SET_MEDICAL_INSTITUTION_INFO_CARD: createRequestTypes(
    "SET_MEDICAL_INSTITUTION_INFO_CARD"
  ),
  SET_DATE_INFO_CARD: createRequestTypes("SET_DATE_INFO_CARD"),
  SET_HOME_TESTING_FORM_DATA: createRequestTypes("SET_HOME_TESTING_FORM_DATA"),
  RESET_HOME_TESTING: createRequestTypes("RESET_HOME_TESTING"),
  CHECK_USER_EXISTS_BY_MOBILE: createRequestTypes(
    "CHECK_USER_EXISTS_BY_MOBILE"
  ),

  SAVE_PATIENT_INFORMATION: createRequestTypes("SAVE_PATIENT_INFORMATION"),
  GET_PAYMENT_LINK_FROM_TRANSACTION_ID: createRequestTypes(
    "GET_PAYMENT_LINK_FROM_TRANSACTION_ID"
  ),
  GET_REGION_LIST: createRequestTypes("GET_REGION_LIST"),
});

/**
 * @function getAllTestLists An actions to support context of getAllTestLists and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const getAllTestLists = (dispatch) => {
  // const store = useSelector((state) => {
  //   return { dashboard: state.dashboard };
  // });
  return (payload, options) => {
    const endPoint = "/home-testing/all-tests";
    AllActions(dispatch, {
      payload: {
        ...payload,
        // userName: store?.dashboard?.subscriber?.subscriberId,
      },
      options: {
        baseUrl,
        method: "get",
        endPoint,
        types: myTypes.GET_ALL_TEST_LIST,
        bearerToken: false,
        restHeader: {},
        ...options,
      },
    });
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
    const endPoint = "/home-testing/previous-tests";
    if (!isEmpty(store?.dashboard?.subscriber?.subscriberId)) {
      AllActions(dispatch, {
        payload: {
          ...payload,
          // userName: store?.dashboard?.subscriber?.subscriberId,
        },
        options: {
          baseUrl,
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
 * @function getAllMedicalInstitutionLists An actions to support context of getAllMedicalInstitutionLists and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const getAllMedicalInstitutionLists = (dispatch) => {
  // const store = useSelector((state) => {
  //   return { dashboard: state.dashboard };
  // });
  return (payload, options) => {
    const endPoint = "/home-testing/all-medical-institutions";
    const medicalTestSlug = Array.isArray(payload?.tests)
      ? payload?.tests?.map((test) => {
          return test.slug;
        })
      : [];

    AllActions(dispatch, {
      payload: {
        ...payload,
        // subscriberId: store?.dashboard?.subscriber?.subscriberId,
        tests: medicalTestSlug?.join(","),
        region: payload?.regions,
        latitude: undefined,
        longitude: undefined,
      },
      options: {
        baseUrl,
        method: "get",
        endPoint,
        types: myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST,
        bearerToken: false,
        restHeader: {},
        ...options,
      },
    });
  };
};

/**
 * @function getPreviousMedicalInstitutionLists An actions to support context of getPreviousMedicalInstitutionLists and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const getPreviousMedicalInstitutionLists = (dispatch) => {
  const store = useSelector((state) => {
    return { dashboard: state.dashboard };
  });
  return (payload, options) => {
    const endPoint = "/home-testing/previous-medical-institutions";
    const medicalTestSlug = Array.isArray(payload?.tests || [])
      ? payload?.tests?.map((test) => {
          return test.slug;
        })
      : [];
    if (!isEmpty(store?.dashboard?.subscriber?.subscriberId)) {
      AllActions(dispatch, {
        payload: {
          ...payload,
          // userName: store?.dashboard?.subscriber?.subscriberId,
          tests: medicalTestSlug?.join(","),
          region: payload?.regions,
          latitude: undefined,
          longitude: undefined,
        },
        options: {
          baseUrl,
          method: "get",
          endPoint,
          types: myTypes.GET_PREV_MEDICAL_INSTITUTION_LIST,
          bearerToken: false,
          restHeader: {},
          ...options,
        },
      });
    }
  };
};

/**
 * @function setMedicalinstitutionInfoCard An actions to support context of setMedicalinstitutionInfoCard and dispatching actions to context reducers, and internal state handlers
 * @param {dispatch} dispatch
 */
export const setMedicalinstitutionInfoCard = (dispatch) => {
  return () => {
    dispatch({
      type: myTypes.SET_MEDICAL_INSTITUTION_INFO_CARD,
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
 * @function setHomeTestingFormData An actions to support context of setHomeTestingFormData and dispatching actions to context reducers, and internal state handlers
 * @param {dispatch} dispatch
 */
export const setHomeTestingFormData = (dispatch) => {
  return (payload) => {
    dispatch({
      type: myTypes.SET_HOME_TESTING_FORM_DATA,
      payload: {
        ...payload,
      },
    });
  };
};

/**
 * @function resetHomeTestingData An actions to support context of resetHomeTestingData and dispatching actions to context reducers, and internal state handlers
 * @param {dispatch} dispatch
 */
export const resetHomeTestingData = (dispatch) => {
  return () => {
    dispatch({
      type: myTypes.RESET_HOME_TESTING,
    });
  };
};

/**
 * @function savePatientInformation An actions to support context of savePatientInformation and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const savePatientInformation = (dispatch) => {
  const store = useSelector((state) => {
    return { dashboard: state.dashboard };
  });
  return (payload, options) => {
    // https://aggregator.peacenepal.com/home-testing-service/public/api/services/home-test/v1/save-patient-information

    const endPoint = "/home-testing/order";
    const d = payload.samePatientInfo
      ? {
          contactName: payload.patientName,
          contactNumber: payload.patientNumber,
        }
      : {};

    const medicalInstitutionSlug =
      payload?.medicalInstitutionSlug?.[0]?.slug || "";
    const medicalTestSlug = Array.isArray(payload?.medicalInstitutionSlug)
      ? payload?.medicalTestSlug?.map((test) => test?.slug || "")
      : [];
    AllActions(dispatch, {
      payload: {
        region: "kathmandu",
        ...payload,
        medicalInstitutionSlug: medicalInstitutionSlug,
        medicalTestSlug: medicalTestSlug,
        userName: store?.dashboard?.subscriber?.subscriberId,
        tnc: payload.TNC,
        ...d,
      }, //DUMMY SET TO SATISFY AGGREGATOR Need to remove
      options: {
        baseUrl,
        method: "post",
        endPoint,
        types: myTypes.SAVE_PATIENT_INFORMATION,
        bearerToken: false,
        restHeader: {},
        ...options,
      },
    });
  };
};

/**
 * @function getRegionLists An actions to support context of getRegionLists and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const getRegionLists = (dispatch) => {
  // const store = useSelector((state) => {
  //   return { dashboard: state.dashboard };
  // });
  return (payload, options) => {
    const endPoint = "/home-testing/regions";
    AllActions(dispatch, {
      payload: {
        ...payload,
        // userName: store?.dashboard?.subscriber?.subscriberId,
      },
      options: {
        baseUrl,
        method: "get",
        endPoint,
        types: myTypes.GET_REGION_LIST,
        bearerToken: true,
        restHeader: {},
        ...options,
      },
    });
  };
};
