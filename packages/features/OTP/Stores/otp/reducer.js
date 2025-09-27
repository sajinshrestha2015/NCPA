import { otpAction } from "./action";

export const OTPReducer = (state, action) => {
  switch (action.type) {
    case otpAction.VERIFYOTP.REQUEST:
      return {
        ...state,
        errorMsg: "",
      };
    case otpAction.VERIFYOTP.SUCCESS: {
      return {
        ...state,
        errorMsg: "",
        data: action?.params?.data,
      };
    }
    case otpAction.VERIFYOTP.FAIL: {
      return {
        ...state,
        errorMsg: "",
      };
    }
    case otpAction.RESENDOTP.REQUEST:
      return {
        ...state,
        errorMsg: "",
      };
    case otpAction.RESENDOTP.SUCCESS: {
       return {
        ...state,
        errorMsg: "",
      };
    }
    case otpAction.RESENDOTP.FAIL: {
      return {
        ...state,
        errorMsg: "",
      };
    }
    default:
      return state;
  }
};
