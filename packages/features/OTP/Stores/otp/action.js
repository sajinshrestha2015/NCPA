import { useCallback } from "react";
import AuthSrv from "../../Services/otpapi";
import { createRequestAction } from "../../utils/common";

export const otpAction = Object.freeze({
  VERIFYOTP: createRequestAction("verifyOTP"),
  RESENDOTP: createRequestAction("resendOTP")
});
export const verifyOTP = (dispatch) => {
  return useCallback(
    async (userInfo, axiosConfig) => {
      dispatch({ type: otpAction.VERIFYOTP.REQUEST });
      try {
        const result = await AuthSrv.verifyOTP({ userName: userInfo.userName, userEnteredOTP: userInfo.userEnteredOTP }, axiosConfig);
        if (result) {
          dispatch({
            type: otpAction.VERIFYOTP.SUCCESS,
            params: {
              data: result?.data?.data?.responseData,
              status: result?.data?.data?.status,
            },
          });
          return result;
        }
      } catch (error) {
        dispatch({
          type: otpAction.VERIFYOTP.FAIL,
        });
        return error.response;
      }
    },
    [dispatch]
  );
};
export const resendOtp = (dispatch) => {
  return useCallback(
    async (userInfo, axiosConfig) => {
      dispatch({ type: otpAction.RESENDOTP.REQUEST });
      try {
        const result = await AuthSrv.resendOTP({ userName: userInfo.userName }, axiosConfig);
        if (result) {
          dispatch({
            type: otpAction.RESENDOTP.SUCCESS,
            params: {
              status: result?.data?.data?.status,
            },
          });
          return result;
        }
      } catch (error) {
        dispatch({
          type: otpAction.RESENDOTP.FAIL,
        });

        return error.response;
      }
    },
    [dispatch]
  );
};
