import { authAction } from "./action";

export const AuthReducer = (state, action) => {
  switch (action.type) {
    case authAction.GENERATETOKEN.REQUEST:
      return {
        ...state,
        isLoggingIn: true,
        errorMsg: "",
      };
    case authAction.GENERATETOKEN.SUCCESS: {
      return {
        ...state,
        errorMsg: "",
        token: action?.params?.token,
      };
    }
    case authAction.GENERATETOKEN.FAIL: {
      return {
        ...state,
        errorMsg: "",
      };
    }
    case authAction.LOGIN.REQUEST:
      return {
        ...state,
        isLoggingIn: true,
        errorMsg: "",
      };
    case authAction.LOGIN.SUCCESS: {
      return {
        ...state,
        errorMsg: "",
        token: action?.params?.token,
      };
    }
    case authAction.LOGIN.FAIL: {
      return {
        ...state,
        errorMsg: "",
      };
    }
    case authAction.GENERATEOTP.REQUEST:
      return {
        ...state,
        errorMsg: "",
      };
    case authAction.GENERATEOTP.SUCCESS: {
      return {
        ...state,
        errorMsg: "",
      };
    }
    case authAction.GENERATEOTP.FAIL: {
      return {
        ...state,
        errorMsg: "",
      };
    }
    case authAction.LOAD_PROFILE.REQUEST: {
      return {
        ...state,

        errorMsg: "",
      };
    }
    case authAction.LOAD_PROFILE.SUCCESS: {
      return {
        ...state,
        profile: action?.params?.profile,
        errorMsg: "",
      };
    }
    case authAction.LOAD_PROFILE.FAIL: {
      return {
        ...state,
        errorMsg: "",
      };
    }
    default:
      return state;
  }
};
