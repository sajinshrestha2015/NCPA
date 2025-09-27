import { useReducerContext } from "../../utils/useReducer";
import { getPolicy, getPaymentHistory } from "./action";
import { PolicyReducer } from "./reducer";

export const STORE_NAME = "MYPOLICY";

// eslint-disable-next-line react-hooks/rules-of-hooks
export const { Context, Provider } = useReducerContext({
  reducer: PolicyReducer,
  actions: {
    getPolicy,
    getPaymentHistory
  },
  initialState: {
    data: "",
  },
  displayName: STORE_NAME,
});
