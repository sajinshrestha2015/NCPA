import { myTypes } from "./adaptor";
import { persistReducer } from "redux-persist";
import storage from "@react-native-async-storage/async-storage";

export const initialState = {
  MVP1ONLY: true,
  MV2USERS: [],
  isFetching: false,
  isError: false,
  response: { data: [], metadata: { itemCount: 0, last_updated: 0 } },
  subscriber: {
    subscriberId: "12345",
  },
  isFirstTimeAccess: true,
};

export const Reducer = (state = initialState, action) => {
  switch (action.type) {
    case myTypes.GET_REGION_LIST.REQUEST:
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case myTypes.GET_REGION_LIST.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,

        response: action.payload,
      };
    }
    case myTypes.GET_REGION_LIST.FAIL: {
      return {
        ...state,
        isFetching: false,
        isError: action?.payload,
      };
    }
    case myTypes.SET_SUBSCRIBER_ID: {
      return {
        ...state,
        MVP1ONLY: true,
        MV2USERS: [],
        subscriber: {
          subscriberId: action.payload,
        },
      };
    }
    case myTypes.SET_FIRST_TIME_ACCESS: {
      return { ...state, isFirstTimeAccess: false };
    }
    default:
      return state;
  }
};

const persistConfig = {
  key: "dashboard",
  storage,
  whitelist: ["isFirstTimeAccess", "response"],
};

export const DashboardReducer = persistReducer(persistConfig, Reducer);
