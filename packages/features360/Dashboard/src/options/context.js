import { useReducerContext } from "@metlife-apac/react-reducers";

import {
  getRegionLists,
  getLoggedInProfile,
  setFirstTimeAccess,
} from "./adaptor";
import { Reducer, initialState } from "./reducer";

export const STORE_NAME = "DashboardService";

// eslint-disable-next-line react-hooks/rules-of-hooks
export const { Context, Provider } = useReducerContext({
  reducer: Reducer,
  actions: {
    getRegionLists,
    getLoggedInProfile,
    setFirstTimeAccess,
  },
  initialState: initialState,
  displayName: STORE_NAME,
});
