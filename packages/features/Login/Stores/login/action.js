import { useCallback } from "react";
import AuthSrv from "../../Services/loginapi";
import { createRequestAction } from "../../utils/common";

export const authAction = Object.freeze({
  GENERATETOKEN: createRequestAction("generateToken"),
  VALIDATETOKEN: createRequestAction("validateToken"),
  LOGIN: createRequestAction("login"),
  GENERATEOTP: createRequestAction("generateOTP"),
  LOAD_PROFILE: createRequestAction("loadProfile"),
});
export const login = (dispatch) => {
  return useCallback(
    async (userInfo, axiosConfig) => {
      dispatch({ type: authAction.LOGIN.REQUEST });
      try {
        const result = await AuthSrv.login(
          { userName: userInfo.userName, password: userInfo.password },
          axiosConfig
        );
        if (result) {
          dispatch({
            type: authAction.LOGIN.SUCCESS,
            params: {
              token: result?.data?.data?.data?.Token,
              status: result?.data?.data?.status,
            },
          });
          return result;
        }
      } catch (error) {
        dispatch({
          type: authAction.LOGIN.FAIL,
        });

        return error.response;
      }
    },
    [dispatch]
  );
};
export const generateToken = (dispatch) => {
  return useCallback(
    async (userInfo, axiosConfig) => {
      dispatch({ type: authAction.GENERATETOKEN.REQUEST });
      try {
        const result = await AuthSrv.generateToken(
          { userName: userInfo.username, password: userInfo.password },
          axiosConfig
        );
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
        });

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

export const generateOtp = (dispatch) => {
  return useCallback(
    async (userInfo, axiosConfig) => {
      dispatch({ type: authAction.GENERATEOTP.REQUEST });
      try {
        const result = await AuthSrv.generateOTP(
          { userName: userInfo.userName },
          axiosConfig
        );
        if (result) {
          dispatch({
            type: authAction.GENERATEOTP.SUCCESS,
            params: {
              status: result?.data?.data?.status,
            },
          });
          return result;
        }
      } catch (error) {
        dispatch({
          type: authAction.GENERATEOTP.FAIL,
        });

        return error.response;
      }
    },
    [dispatch]
  );
};

export const loadProfile = (dispatch) => {
  return useCallback(
    async (userInfo, axiosConfig) => {
      dispatch({ type: authAction.LOAD_PROFILE.REQUEST });
      try {
        const result = await AuthSrv.loadProfile(
          { mobileNumber: userInfo.userName },
          axiosConfig
        );
        if (result) {
          dispatch({
            type: authAction.LOAD_PROFILE.SUCCESS,
            params: {
              profile: result.data?.data?.data?.user,
              // status: result?.data?.data?.status,
            },
          });
          return result;
        }
      } catch (error) {
        dispatch({
          type: authAction.LOAD_PROFILE.FAIL,
        });

        return error.response;
      }
    },
    [dispatch]
  );
};
