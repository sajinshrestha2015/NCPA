import { useReducerContext } from "@metlife-apac/react-reducers";
import { getAmbulanceLists } from "./adaptor";
import { Reducer } from "./reducer";

export const STORE_NAME = "AmbulanceService";

// eslint-disable-next-line react-hooks/rules-of-hooks
export const { Context, Provider } = useReducerContext({
  reducer: Reducer,
  actions: {
    getAmbulanceLists,
  },
  initialState: {
    state: {
      isFetching: false,
      isError: false,
      response: {},
    },
  },
  displayName: STORE_NAME,
});
