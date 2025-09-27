import { AllActions } from "@metlife-apac/react-context-actions";
import { isEmpty, isArray } from "lodash";

import { createRequestTypes } from "@metlife-apac/react-api";
import { useAuth } from "@metlife-apac/react-hooks";
import Config from "react-native-config";
const baseUrl = Config.API_URL;

export const myTypes = Object.freeze({
  GET_COMMON_HEALTH_CONCERNS: createRequestTypes("GET_COMMON_HEALTH_CONCERNS"),
  GET_SPECIALITY_MEDICAL_CONCERNS: createRequestTypes(
    "GET_SPECIALITY_MEDICAL_CONCERNS"
  ),
  GET_PREV_MEDICAL_CONCERNS: createRequestTypes("GET_PREV_MEDICAL_CONCERNS"),
  GET_PAYMENT_LINK_FROM_TRANSACTION_ID: createRequestTypes(
    "GET_PAYMENT_LINK_FROM_TRANSACTION_ID"
  ),
  SET_FIRST_TIME_ACCESS: createRequestTypes("SET_FIRST_TIME_ACCESS"),

  GET_PREV_MEDICAL_INSTITUTION_LIST: createRequestTypes(
    "GET_PREV_MEDICAL_INSTITUTION_LIST"
  ),
  GET_ALL_MEDICAL_INSTITUTION_LIST: createRequestTypes(
    "GET_ALL_MEDICAL_INSTITUTION_LIST"
  ),
  GET_ALL_MEDICAL_INSTITUTION_LIST_WITH_LOCATION: createRequestTypes(
    "GET_ALL_MEDICAL_INSTITUTION_LIST_WITH_LOCATION"
  ),

  SET_PHYSICAL_DOCTOR_FORM_DATA: createRequestTypes(
    "SET_PHYSICAL_DOCTOR_FORM_DATA"
  ),
  RESET_PHYSICAL_DOCTOR_FORM_DATA: createRequestTypes(
    "RESET_PHYSICAL_DOCTOR_FORM_DATA"
  ),
  GET_REGIONS_BY_MEDICAL_CONCERN: createRequestTypes(
    "GET_REGIONS_BY_MEDICAL_CONCERN"
  ),
  GET_DOCTORS_LIST: createRequestTypes("GET_DOCTORS_LIST"),

  SET_DATE_INFO_CARD: createRequestTypes("SET_DATE_INFO_CARD"),

  SAVE_PHYSICAL_DOCTOR_DATA: createRequestTypes("  SAVE_PHYSICAL_DOCTOR_DATA"),
});

/**
 * @function getCommonHealthConcerns An actions to support context of getCommonHealthConcerns and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const getCommonHealthConcerns = (dispatch) => {
  return (payload, options) => {
    const endPoint = "/physical-doctor/medical-concerns/common";
    AllActions(dispatch, {
      payload,
      options: {
        baseUrl,
        method: "get",
        endPoint,
        types: myTypes.GET_COMMON_HEALTH_CONCERNS,
        bearerToken: false,
        restHeader: {},
        ...options,
      },
    });
  };
};

/**
 * @function specialityMedicalConcerns An actions to support context of specialityMedicalConcerns and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const specialityMedicalConcerns = (dispatch) => {
  return (payload, options) => {
    const endPoint = "/physical-doctor/medical-concerns/specialities";
    AllActions(dispatch, {
      payload,
      options: {
        baseUrl,
        method: "get",
        endPoint,
        types: myTypes.GET_SPECIALITY_MEDICAL_CONCERNS,
        bearerToken: false,
        restHeader: {},
        ...options,
      },
    });
  };
};

/**
 * @function getAllPreviousMedicalConcerns An actions to support context of getAllPreviousMedicalConcerns and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const getAllPreviousMedicalConcerns = (dispatch) => {
  const { profile } = useAuth();
  const userName = profile?.userName || "";

  return (payload, options) => {
    const endPoint = "/physical-doctor/previous-medical-concerns";
    if (!isEmpty(userName)) {
      AllActions(dispatch, {
        payload: {
          ...payload,
          // userName,
        },
        options: {
          baseUrl,
          method: "get",
          endPoint,
          types: myTypes.GET_PREV_MEDICAL_CONCERNS,
          bearerToken: false,
          restHeader: {},
          ...options,
        },
      });
    }
  };
};

/**
 * @function getPreviousSelectedMedicalInstitution An actions to support context of getPreviousSelectedMedicalInstitution and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const getPreviousSelectedMedicalInstitution = (dispatch) => {
  const { profile } = useAuth();
  const userName = profile?.userName || "";

  return (payload, options) => {
    const endPoint = "/physical-doctor/previous-hospitals";
    let newPayload = {};
    if (payload?.medical_concern?.testType !== "") {
      newPayload[payload.medical_concern.testType] =
        payload?.medical_concern?.slug || "";
    }

    if (!isEmpty(userName)) {
      AllActions(dispatch, {
        payload: {
          ...newPayload,
          // userName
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
 * @function getAllSelectedMedicalInstitution An actions to support context of getAllSelectedMedicalInstitution and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const getAllSelectedMedicalInstitution = (dispatch) => {
  return (payload, options) => {
    const endPoint = "/physical-doctor/hospitals";

    let newPayload = {};
    if (payload?.medical_concern?.testType !== "") {
      newPayload[payload.medical_concern.testType] =
        payload?.medical_concern?.slug || "";
    }
    if (payload?.latitude) {
      newPayload.latitude = payload.latitude;
      newPayload.longitude = payload.longitude;
    }

    AllActions(dispatch, {
      payload: newPayload,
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
 * @function setPhysicalDoctorFormData An actions to support context of setPhysicalDoctorFormData and dispatching actions to context reducers, and internal state handlers
 * @param {dispatch} dispatch
 */
export const setPhysicalDoctorFormData = (dispatch) => {
  return (payload) => {
    dispatch({
      type: myTypes.SET_PHYSICAL_DOCTOR_FORM_DATA,
      payload,
    });
  };
};

/**
 * @function resetPhysicalDoctorFormData An actions to support context of resetPhysicalDoctorFormData and dispatching actions to context reducers, and internal state handlers
 * @param {dispatch} dispatch
 */
export const resetPhysicalDoctorFormData = (dispatch) => {
  return () => {
    dispatch({
      type: myTypes.RESET_PHYSICAL_DOCTOR_FORM_DATA,
    });
  };
};

/**
 * @function getRegionsByMedicalConcern An actions to support context of getRegionsByMedicalConcern and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const getRegionsByMedicalConcern = (dispatch) => {
  return (payload, options) => {
    const endPoint = "/physical-doctor/cities";

    let newPayload = {};
    if (payload?.medical_concern?.testType !== "") {
      newPayload[payload.medical_concern.testType] =
        payload?.medical_concern?.slug || "";
    }

    AllActions(dispatch, {
      payload: newPayload,
      options: {
        baseUrl,
        method: "get",
        endPoint,
        types: myTypes.GET_REGIONS_BY_MEDICAL_CONCERN,
        bearerToken: false,
        restHeader: {},
        ...options,
      },
    });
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
    const endPoint = "/physical-doctor/doctors";

    let newPayload = {
      hospital: payload.hospital,
      // userName,
    };

    if (payload?.medical_concern?.testType !== "") {
      newPayload[payload.medical_concern.testType] =
        payload?.medical_concern?.slug || "";
    }

    AllActions(dispatch, {
      payload: newPayload,
      options: {
        baseUrl,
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
 * @function savePhysicalDoctorData An actions to support context of savePhysicalDoctorData and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const savePhysicalDoctorData = (dispatch) => {
  const { profile } = useAuth();
  const userName = profile?.userName || "";

  return (payload, options) => {
    const endPoint = "/physical-doctor/v2/order";
    const consultationTime = payload?.consultationTime?.split(" ");
    AllActions(dispatch, {
      payload: {
        ...payload,
        files: isArray(payload?.files)
          ? payload?.files?.map((v) => v?.path)
          : [],
        consultationTime: consultationTime[0],
        userName,
      },
      options: {
        baseUrl,
        method: "post",
        endPoint,
        types: myTypes.SAVE_PHYSICAL_DOCTOR_DATA,
        bearerToken: false,
        restHeader: {},
        ...options,
      },
    });
  };
};
