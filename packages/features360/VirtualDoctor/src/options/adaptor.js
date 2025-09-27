import { useCallback } from "react";
import { AllActions } from "@metlife-apac/react-context-actions";

import { createRequestTypes } from "@metlife-apac/react-api";
import { useSelector } from "react-redux";
import { useAuth } from "@metlife-apac/react-hooks";
import { isArray, isEmpty } from "@metlife-one-nepal/validators";

//const baseUrl = "https://yaadaaya.com/";
import Config from "react-native-config";
const baseUrl = Config.API_URL;

export const myTypes = Object.freeze({
  GET_ALL_TEST_LIST: createRequestTypes("GET_ALL_TEST_LIST"),
  GET_SPECIALITY_MEDICAL_CONCERNS: createRequestTypes(
    "GET_SPECIALITY_MEDICAL_CONCERNS"
  ),
  GET_PREV_TEST_LIST: createRequestTypes(
    "GET_PREV_TEST_LIST_VIRTUAL_DOC_MEDICAL_CONCERN"
  ),
  SET_FIRST_TIME_ACCESS: createRequestTypes("SET_FIRST_TIME_ACCESS"),
  GET_VIRTUAL_DOCTORS_LIST: createRequestTypes("GET_VIRTUAL_DOCTORS_LIST"),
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
  SET_VIRTUAL_DOCTOR_FORM_DATA: createRequestTypes(
    "SET_VIRTUAL_DOCTOR_FORM_DATA"
  ),

  RESET_VIRTUAL_DOCTOR: createRequestTypes("RESET_VIRTUAL_DOCTOR"),
  CHECK_USER_EXISTS_BY_MOBILE: createRequestTypes(
    "CHECK_USER_EXISTS_BY_MOBILE"
  ),

  SAVE_PATIENT_INFORMATION: createRequestTypes("SAVE_PATIENT_INFORMATION"),
  GET_PAYMENT_LINK_FROM_TRANSACTION_ID: createRequestTypes(
    "GET_PAYMENT_LINK_FROM_TRANSACTION_ID"
  ),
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
      const endPoint = "/virtual-doctor/medical-concerns/common";
      AllActions(dispatch, {
        payload,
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
    }
  };
};

/**
 * @function specialityMedicalConcerns An actions to support context of specialityMedicalConcerns and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const specialityMedicalConcerns = (dispatch) => {
  const store = useSelector((state) => {
    return { dashboard: state.dashboard };
  });
  return (payload, options) => {
    if (!isEmpty(store?.dashboard?.subscriber?.subscriberId)) {
      const endPoint = "/virtual-doctor/medical-concerns/specialities";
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
      const endPoint = "/virtual-doctor/previous-medical-concerns";
      AllActions(dispatch, {
        payload,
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
 * @function getDoctorsList An actions to support context of getDoctorsList and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const getDoctorsList = (dispatch) => {
  const { profile } = useAuth();
  const userName = profile?.userName || "";

  return (payload, options) => {
    const endPoint = "/virtual-doctor/doctors";
    let newPayload = {
      // hospital: payload.hospital,
      // userName,
    };
    if (payload?.medical_concern?.testType !== "") {
      newPayload[payload?.medical_concern?.testType] =
        payload?.medical_concern?.slug || "";
    }
    AllActions(dispatch, {
      payload: newPayload,
      options: {
        baseUrl,
        method: "get",
        endPoint,
        types: myTypes.GET_VIRTUAL_DOCTORS_LIST,
        bearerToken: false,
        restHeader: {},
        ...options,
      },
    });
  };
};

/**
 * @function getAllMedicalInstitutionLists An actions to support context of getAllMedicalInstitutionLists and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
// export const getAllMedicalInstitutionLists = (dispatch) => {
//   return (payload, options) => {
//     const endPoint = "/v1/all-medical-institutions";
//     AllActions(dispatch, {
//       payload,
//       options: {
//         baseUrl,
//         method: "get",
//         endPoint,
//         types: myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST,
//         bearerToken: false,
//         restHeader: {},
//         ...options,
//       },
//     });
//   };
// };

/**
 * @function getPreviousMedicalInstitutionLists An actions to support context of getPreviousMedicalInstitutionLists and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
// export const getPreviousMedicalInstitutionLists = (dispatch) => {
//   return (payload, options) => {
//     const endPoint = "/v1/previous-medical-institutions";
//     AllActions(dispatch, {
//       payload,
//       options: {
//         baseUrl,
//         method: "get",
//         endPoint,
//         types: myTypes.GET_PREV_MEDICAL_INSTITUTION_LIST,
//         bearerToken: false,
//         restHeader: {},
//         ...options,
//       },
//     });
//   };
// };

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
 * @function setVirtualDoctorFormData An actions to support context of setVirtualDoctorFormData and dispatching actions to context reducers, and internal state handlers
 * @param {dispatch} dispatch
 */
export const setVirtualDoctorFormData = (dispatch) => {
  return (payload) => {
    dispatch({
      type: myTypes.SET_VIRTUAL_DOCTOR_FORM_DATA,
      payload,
    });
  };
};

/**
 * @function resetVirtualDoctorData An actions to support context of resetVirtualDoctorData and dispatching actions to context reducers, and internal state handlers
 * @param {dispatch} dispatch
 */
export const resetVirtualDoctorData = (dispatch) => {
  return () => {
    dispatch({
      type: myTypes.RESET_VIRTUAL_DOCTOR,
    });
  };
};

/**
 * @function savePatientInformation An actions to support context of savePatientInformation and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
// export const savePatientInformation = (dispatch) => {
//   return (payload, options) => {
//     const endPoint = "/virtual-doctor/order";
//     AllActions(dispatch, {
//       payload,
//       options: {
//         baseUrl,
//         method: "get",
//         endPoint,
//         types: myTypes.SAVE_PATIENT_INFORMATION,
//         bearerToken: false,
//         restHeader: {},
//         ...options,
//       },
//     });
//   };
// };

/**
 * @function saveVirtualDoctorData An actions to support context of saveVirtualDoctorData and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const saveVirtualDoctorData = (dispatch) => {
  const store = useSelector((state) => {
    return { dashboard: state.dashboard };
  });
  return (payload, options) => {
    if (!isEmpty(store?.dashboard?.subscriber?.subscriberId)) {
      const endPoint = "/virtual-doctor/order";

      let newPayload = {
        // hospital: payload.hospital,
        // userName,
      };
      if (payload?.medicalConcern?.testType !== "") {
        newPayload[payload?.medicalConcern?.testType] =
          payload?.medicalConcern?.slug || "";
      }
      const consultationTime = payload?.consultationTime?.split(" ");
      AllActions(dispatch, {
        payload: {
          consultationTime: consultationTime[0],
          files: isArray(payload?.files)
            ? payload?.files?.map((v) => v?.path)
            : [],
          patientType: payload.patientType,
          relationship: payload?.relationship,
          userName: store?.dashboard?.subscriber?.subscriberId,
          doctor: payload?.doctor,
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
          addressLine2: payload?.addressLine2,
          insideRingroad: payload?.insideRingroad,
          ...newPayload,
        },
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
    }
  };
};
