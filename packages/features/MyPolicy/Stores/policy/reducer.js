import { policyAction } from "./action";

export const PolicyReducer = (state, action) => {
  switch (action.type) {
    case policyAction.GETPOLICY.REQUEST:
      return {
        ...state,
        errorMsg: "",
      };
    case policyAction.GETPOLICY.SUCCESS: {
      return {
        ...state,
        errorMsg: "",
        data: action?.params?.data,
      };
    }
    case policyAction.GETPOLICY.FAIL: {
      return {
        ...state,
        errorMsg: "",
      };
    }
    case policyAction.GETPAYMENTHISTORY.REQUEST:
      return {
        ...state,
        errorMsg: "",
      };
    case policyAction.GETPAYMENTHISTORY.SUCCESS: {
      return {
        ...state,
        errorMsg: "",
        data: action?.params?.data,
      };
    }
    case policyAction.GETPAYMENTHISTORY.FAIL: {
      return {
        ...state,
        errorMsg: "",
      };
    }
    default:
      return state;
  }
};
