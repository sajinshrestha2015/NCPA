import { AllActions } from "@metlife-apac/react-context-actions";

import { createRequestTypes } from "@metlife-apac/react-api";
import Config from "react-native-config";
export const myTypes = Object.freeze({
  GET_AMBULANCE_LIST: createRequestTypes("GET_AMBULANCE_LIST"),
  GET_AMBULANCE_LIST_WITH_LOCATION: createRequestTypes(
    "GET_AMBULANCE_LIST_WITH_LOCATION"
  ),
});

/**
 * @function getAmbulanceLists An actions to support context of getAmbulanceLists and dispatching actions to context reducers, api calls and internal state handlers
 * @param {dispatch} dispatch
 */
export const getAmbulanceLists = (dispatch) => {
  return (payload, options) => {
    const endPoint = "/ambulance/v1/ambulances";

    AllActions(dispatch, {
      payload,
      options: {
        baseUrl: Config.API_URL,
        method: "get",
        endPoint,
        types: myTypes.GET_AMBULANCE_LIST,
        bearerToken: true,
        restHeader: {},
        isAmbulanceService: true,
        ...options,
      },
    });
  };
};
