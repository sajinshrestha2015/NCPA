import { useReducerContext } from "../../utils/useReducer";
import {
  generateToken,
  validateToken,
  login,
  generateOtp,
  loadProfile,
} from "./action";
import { AuthReducer } from "./reducer";

export const STORE_NAME = "Login";

// eslint-disable-next-line react-hooks/rules-of-hooks
export const { Context, Provider } = useReducerContext({
  reducer: AuthReducer,
  actions: {
    generateToken,
    validateToken,
    login,
    generateOtp,
    loadProfile,
  },
  initialState: {
    token: "",
    profile: {},
  },
  displayName: STORE_NAME,
});
