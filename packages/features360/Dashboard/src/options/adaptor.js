import { useContext } from "react";
import Config from "react-native-config";

import { AllActions } from "@metlife-apac/react-context-actions";
import { createRequestTypes } from "@metlife-apac/react-api";
export const myTypes = Object.freeze({
  GET_REGION_LIST: createRequestTypes("GET_REGION_LIST"),
  SET_SUBSCRIBER_ID: "SET_SUBSCRIBER_ID",
  SET_FIRST_TIME_ACCESS: "SET_FIRST_TIME_ACCESS",
});

/**
 * @function getRegionLists An actions to support context of getRegionLists and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const getRegionLists = (dispatch) => {
  return (payload, options) => {
    const endPoint = "/ambulance/v1/ambulances/cities";

    AllActions(dispatch, {
      payload,
      options: {
        baseUrl: Config.API_URL,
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

/**
 * @function getLoggedInProfile An actions to support context of getLoggedInProfile and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
/**
 * Comment because function not use ever and unit testing is having problem
 */
// export const getLoggedInProfile = (dispatch) => {
//   const { loadProfile } = useContext(AuthContext);

//   return async (payload, options) => {
//     const axiosConfig = {
//       baseURL: Config.API_URL,
//       timeout: 100000,
//       headers: {
//         "Access-Control-Allow-Origin": "*",
//         "Access-Control-Allow-Methods": "GET,PUT,POST,DELETE,PATCH,OPTIONS",
//         "Access-Control-Allow-Headers":
//           "Origin, Content-Type, Access-Control-Allow-Headers, Authorization, X-Auth-Token",
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${payload?.token}`,
//       },
//     };

//     const result = await loadProfile(
//       {
//         // userName: payload?.userName
//       },
//       axiosConfig
//     );

//     if (result?.data?.data?.status === "success") {
//       dispatch({
//         type: myTypes.SET_SUBSCRIBER_ID,
//         payload: payload?.userName,
//       });
//       options?.onSuccess(result?.data?.data?.data || {});
//     } else {
//       options?.onFailure(result);
//     }
//   };
// };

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
