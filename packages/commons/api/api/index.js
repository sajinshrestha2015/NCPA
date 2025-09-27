/**
 * _auth.js replacement
 */
import { axiosPrivate as _axiosPrivate } from "@metlife-one/apiclient";
import _axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { isUndefined, isEmpty, concat } from "lodash";
import RNSecureKeyStore from "react-native-secure-key-store";

// import {navigate} from '../constants/RootNavigation';
_axios.defaults.timeout = 30000;

export const CONTENT_TYPE = {
  JSON: "application/json",
  FORM_DATA: "multipart/form-data",
  URL_ENCODED: "application/x-www-form-urlencoded",
};

export const getTokenFromSecureKeyStore = async (key) => {
  let val = "";
  await RNSecureKeyStore.get(key).then(
    (res) => {
      const re = new RegExp('"', "g");
      val = JSON.stringify(res).replace(re, "");
    },
    async (err) => {
      val = await AsyncStorage.getItem(key);
      // __DEV__ && console.log("err", err);
    }
  );
  return val;
};

/**
 * @function HeaderData a functions that saves the bearer token found in login to async storage so that other api can use the same token
 * @param {Enumerator} contentType
 * @param {string} bearerToken
 * @returns {object}
 */
export const HeaderData = async (
  contentType = CONTENT_TYPE.JSON,
  bearerToken = false,
  rest = {}
) => {
  let tokenVal = "";
  const newToken = await getTokenFromSecureKeyStore("@Token");
  if (typeof newToken === "string") {
    tokenVal = newToken.replace(/"/g, "");
  }

  const token =
    bearerToken === true || bearerToken === false ? tokenVal : bearerToken;

  if (isEmpty(token)) {
    return {
      "Content-Type": contentType ? contentType : "application/json",
      ...rest,
    };
  } else if (contentType) {
    if (isEmpty(token)) {
      return {
        "Content-Type": contentType ? contentType : "application/json",
        ...rest,
      };
    }
    return {
      Authorization: "Bearer " + token,
      "Content-Type": contentType ? contentType : "application/json",
      ...rest,
    };
  } else {
    return {
      Authorization: "Bearer " + token,
      "Content-Type": contentType ? contentType : "application/json",
      ...rest,
    };
  }
};
/**
 * @function AllApi a functions that can be use to call any api with any method at any end point, with any payload or content-type and bearer token
 * @param {object} action
 * @returns
 */
export const AllApi = async (
  action = {
    options: {
      baseUrl: "https:/api.metlife.com.np/",
      method: "post",
      endPoint: "v1/api/categories",
      types: {},
      bearerToken: false,
      onSuccess: () => __DEV__ && console.log("hello"),
      onFailure: () => __DEV__ && console.log("adf"),
      contentType: false,
      restHeader: {},
    },
    payload: {},
  }
) => {
  const newToken = await getTokenFromSecureKeyStore("@Token");
  const axios = isEmpty(newToken) ? _axios : _axiosPrivate;
  const headerDataFormat = await HeaderData(
    action?.options?.contentType,
    action?.options?.bearerToken,
    action?.options?.restHeader
  );
  let endPoint = action?.options?.baseUrl + action?.options?.endPoint;
  let response = null;

  if (action?.options?.method == "POST" || action?.options?.method == "post") {
    response = await axios.post(
      endPoint,
      action?.payload,
      isEmpty(newToken)
        ? {
            headers: await HeaderData(
              action?.options?.contentType,
              action?.options?.bearerToken,
              action?.options?.restHeader
            ),
          }
        : {
            // baseURL: Config.API_URL + "/become-agent/v1/content/faqs",
            timeout: 100000,
            headers: {
              ...headerDataFormat,
            },
          }
    );
  } else if (
    action?.options?.method == "PUT" ||
    action?.options?.method == "put"
  ) {
    response = await axios.put(endPoint, action?.payload, {
      headers: await HeaderData(
        action?.options?.contentType,
        action?.options?.bearerToken,
        action?.options?.restHeader
      ),
    });
  } else if (
    action?.options?.method == "DELETE" ||
    action?.options?.method == "delete"
  ) {
    response = await axios.delete(endPoint, {
      params: { ...action?.options?.params },
      headers: await HeaderData(
        action?.options?.contentType,
        action?.options?.bearerToken,
        action?.options?.restHeader
      ),
    });
  } else if (
    action?.options?.method === false &&
    typeof action?.options?.endPoint == "function"
  ) {
    response = await action?.options?.endPoint();
  } else {
    response = await axios.get(endPoint, {
      params: { ...action?.payload },
      headers: await HeaderData(
        action?.options?.contentType,
        action?.options?.bearerToken,
        action?.options?.restHeader
      ),
    });
  }
  if (action?.options?.bearerToken === true) {
    if (!isUndefined(response?.data?.access_token)) {
      await AsyncStorage.setItem("@Token", response?.data?.access_token);
    }
  }
  // __DEV__ && console.log("API RESPONSE", response);
  return response;
};
/**
 * @function findAsyncToken can be used to get the token from the asyncstorage
 * @returns {Promise<string>}
 */
export const findAsyncToken = async () => {
  const token = await AsyncStorage.getItem("token");
  if (isEmpty(token)) {
    throw new Error("error");
  } else {
    return token;
  }
};

/**
 * @function createRequestTypes to create a types that can be standarized for dispatch
 * @param {string} action A value that is to be created into actions
 * @returns {object} object with _request,_success,_fail
 */
export const createRequestTypes = (action) => {
  return {
    REQUEST: `${action}_request`,
    SUCCESS: `${action}_success`,
    FAIL: `${action}_failure`,
  };
};
