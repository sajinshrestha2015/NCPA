import { useCallback } from "react";
import AuthSrv from "../../Services/policyapi";
import { createRequestAction } from "../../utils/common";

export const policyAction = Object.freeze({
  GETPOLICY: createRequestAction("getPolicy"),
  GETPAYMENTHISTORY: createRequestAction("getPaymentHistory")
});
export const getPolicy = (dispatch) => {
  return useCallback(
    async (userInfo, axiosConfig) => {
      dispatch({ type: policyAction.GETPOLICY.REQUEST });
      try {
        const result = await AuthSrv.getPolicy({}, axiosConfig);
        if (result) {
          dispatch({
            type: policyAction.GETPOLICY.SUCCESS,
            params: {
              data: result?.data?.data?.responseData,
              status: result?.data?.data?.status,
            },
          });
          return result;
        }
      } catch (error) {
        dispatch({
          type: policyAction.GETPOLICY.FAIL,
        });
        return error.response;
      }
    },
    [dispatch]
  );
};

export const getPaymentHistory = (dispatch) => {
  return useCallback(
    async (userInfo, axiosConfig) => {
      dispatch({ type: policyAction.GETPAYMENTHISTORY.REQUEST });
      try {
        const result = await AuthSrv.getPaymentHistory({}, axiosConfig);
        if (result) {
          dispatch({
            type: policyAction.GETPAYMENTHISTORY.SUCCESS,
            params: {
              data: result?.data?.data?.responseData,
              status: result?.data?.data?.status,
            },
          });
          return result;
        }
      } catch (error) {
        dispatch({
          type: policyAction.GETPAYMENTHISTORY.FAIL,
        });
        return error.response;
      }
    },
    [dispatch]
  );
};
