import { useReducerContext } from "@metlife-apac/react-reducers";
import { setFirstTimeAccess } from "./adaptor";
import { Reducer, initialState } from "./reducer";

export const STORE_NAME = "HealthyPushReminderReducer";

// eslint-disable-next-line react-hooks/rules-of-hooks
export const { Context, Provider } = useReducerContext({
  reducer: Reducer,
  actions: {
    setFirstTimeAccess,
  },
  initialState: initialState,
  displayName: STORE_NAME,
});
