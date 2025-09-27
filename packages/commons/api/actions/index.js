import {
  AllApi,
  CONTENT_TYPE,
  createRequestTypes,
} from "@metlife-apac/react-api";
import Toast from "react-native-toast-message";
/**
 * @function AllActions A function that is used to dispatch actions and also call api using the options in param1
 * @param {function} dispatch
 * @param {object} param1
 * @returns
 */
export const AllActions = async (
  dispatch,
  {
    payload = {},
    options = {
      baseUrl: "https:/api.metlife.com.np/",
      method: "post",
      endPoint: "delivery-user/login",
      types: createRequestTypes("TEST"),
      bearerToken: false,
      onSuccess: false,
      onFailure: false,
      contentType: CONTENT_TYPE.JSON,
      restHeader: {},
    },
  }
) => {
  dispatch({
    type: options.types.REQUEST,
    payload: { options, payload: payload },
  });
  try {
    let opt = {
      baseUrl: "https:/api.metlife.com.np/",
      method: "post",
      endPoint: "delivery-user/login",
      types: createRequestTypes("TEST"),
      bearerToken: false,
      onSuccess: false,
      onFailure: false,
      contentType: CONTENT_TYPE.JSON,
      restHeader: {},
    };
    const result = await AllApi({
      options: { ...opt, ...options },
      payload: payload,
    });
    if (result) {
      if (options.onSuccess) {
        options.onSuccess(result);
      }
      dispatch({
        type: options.types.SUCCESS,
        payload: result?.data,
      });
      return result;
    }
  } catch (error) {
    // __DEV__ && console.log("API RESPONSE ERR", error, error?.response);
    if (error?.message == "Network Error") {
      if (!options?.isAmbulanceService) {
        Toast.show({
          type: "error",
          visibilityTime: 8000,
          text1: "Please check your Internet connection",
        });
      }
    } else {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1: "Something went wrong. Please try again",
      });
    }

    // if (error?.response?.data?.message) {
    //   alert(error?.response?.data?.message);
    // }
    if (options.onFailure) {
      options.onFailure(error);
    }
    dispatch({
      type: options.types.FAIL,
      payload: error,
    });

    return error.response;
  }
};
