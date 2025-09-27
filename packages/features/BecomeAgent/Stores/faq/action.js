import { useCallback } from "react";
import AuthSrv from "../../Services/faqapi";
import { createRequestAction } from "../../utils/common";

export const faqAction = Object.freeze({
  fetchData: createRequestAction("fetchDATA"),
});
export const fetchDATA = (dispatch) => {
  return useCallback(
    async (axiosConfig) => {
      dispatch({ type: faqAction.fetchData.REQUEST });
      try {
        const result = await AuthSrv.fetchData(axiosConfig);
        if (result) {
          dispatch({
            type: faqAction.fetchData.SUCCESS,
            params: {
              data: result?.data?.data?.responseData,
              status: result?.data?.data?.status,
              //data: result,
            },
          });
          return result;
        }
      } catch (error) {
        dispatch({
          type: faqAction.fetchData.FAIL,
        });
        return error.response;
      }
    },
    [dispatch]
  );
};
