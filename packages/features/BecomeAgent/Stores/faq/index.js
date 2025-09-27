import { useReducerContext } from "../../utils/useReducer";
import { fetchDATA } from "./action";
import { FAQReducer } from "./reducer";

export const STORE_NAME = "FAQ";

// eslint-disable-next-line react-hooks/rules-of-hooks
export const { Context, Provider } = useReducerContext({
  reducer: FAQReducer,
  actions: {
    fetchDATA,
  },
  initialState: {
    data: "",
  },
  displayName: STORE_NAME,
});
