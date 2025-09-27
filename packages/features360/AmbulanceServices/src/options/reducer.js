import { myTypes } from "./adaptor";
import { persistReducer } from "redux-persist";
import storage from "@react-native-async-storage/async-storage";

export const Reducer = (
  state = {
    isFetching: false,
    isError: false,
    response: {
      data: [],
      metadata: { itemCount: 0, last_updated: 0 },
    },
  },
  action
) => {
  switch (action.type) {
    case myTypes.GET_AMBULANCE_LIST.REQUEST:
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case myTypes.GET_AMBULANCE_LIST.SUCCESS: {
      return {
        ...state,
        isFetching: false,
        isError: false,
        response: action.payload,
      };
    }
    case myTypes.GET_AMBULANCE_LIST.FAIL: {
      return {
        ...state,
        isFetching: false,
        isError: action?.payload,
      };
    }
    default: {
      return state;
    }
  }
};

const persistConfig = {
  key: "ambulanceServices",
  storage,
};

export const AmbulanceServiceReducer = persistReducer(persistConfig, Reducer);
