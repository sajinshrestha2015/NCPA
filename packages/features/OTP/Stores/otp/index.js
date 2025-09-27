import { useReducerContext } from "../../utils/useReducer";
import { verifyOTP, resendOtp } from "./action";
import { OTPReducer } from "./reducer";

export const STORE_NAME = "OTP";

// eslint-disable-next-line react-hooks/rules-of-hooks
export const { Context, Provider } = useReducerContext({
  reducer: OTPReducer,
  actions: {
    verifyOTP,
    resendOtp,
  },
  initialState: {
    data: "",
  },
  displayName: STORE_NAME,
});
