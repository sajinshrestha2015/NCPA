import { useCallback } from "react";
import { Alert } from "react-native";
import AuthSrv from "../../services/loginapi";
import { createRequestAction } from "../../utils/common";

export const authAction = Object.freeze({
  GENERATETOKEN: createRequestAction("generateToken"),
  VALIDATETOKEN: createRequestAction("validateToken"),
});

export const generateToken = (dispatch) => {
  return useCallback(
    async (userName, axiosConfig) => {
      dispatch({ type: authAction.GENERATETOKEN.REQUEST });
      let alertMsgFlag = false;
      try {
        const result = await AuthSrv.generateToken({ userName }, axiosConfig);
        // __DEV__ && console.log(result.data.data.token);
        // const token = result.data.data.token;
        // setToken(token);
        // return result;
        if (result) {
          dispatch({
            type: authAction.GENERATETOKEN.SUCCESS,
            params: {
              token: result?.data?.data?.token,
              status: result?.data?.data?.status,
            },
          });
          return result;
        }
      } catch (error) {
        dispatch({
          type: authAction.GENERATETOKEN.FAIL,
          // errorMsh: REQUESTIMEOUT,
        });
        // __DEV__ && console.log(error);
        if (!alertMsgFlag) {
          alertMsgFlag = true;
          Alert.alert(
            "Error " + error.response.status,
            error.response.data.errorMessage,
            [
              {
                text: "OK",
                onPress: () => {
                  alertMsgFlag = false;
                },
              },
            ],
            { cancelable: true }
          );
        }
        return error.response;
      }
    },
    [dispatch]
  );
};

export const validateToken = (dispatch) => {
  return useCallback(
    async (token, axiosConfig) => {
      dispatch({ type: authAction.VALIDATETOKEN.REQUEST });

      try {
        const result = await AuthSrv.validateToken({ token }, axiosConfig);
        // __DEV__ && console.log(result.data.data.token);
        // const token = result.data.data.token;
        // setToken(token);
        // return result;
        if (result) {
          //     dispatch({
          //         type: authAction.VALIDATETOKEN.SUCCESS,
          //         params: {
          //             token: result?.data?.data?.token,
          //             status: result?.data?.data?.status,
          //         },
          //     });
          return result;
        }
      } catch (error) {
        dispatch({
          type: authAction.VALIDATETOKEN.FAIL,
          // errorMsh: REQUESTIMEOUT,
        });
        // __DEV__ && console.log(error);
        return error.response;
      }
    },
    [dispatch]
  );
};
