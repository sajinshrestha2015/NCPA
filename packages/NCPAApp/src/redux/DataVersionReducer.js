import { createRequestTypes } from "@metlife-apac/react-api";
import { persistReducer } from "redux-persist";
import storage from "@react-native-async-storage/async-storage";

const allTypes = Object.freeze({
  DATA_VERSION: createRequestTypes("DATA_VERSION"),
});

let initialState = {
  response: {
    data: {
      features: {
        "360Health": {
          ambulance: { version: 99999, isAvailable: "true" },
          "home-testing": { version: 99999, isAvailable: "true" },
          region: { version: 99999, isAvailable: "true" },
          city: { version: 99999, isAvailable: "true" },
          reminderQuotes: { version: 99999, isAvailable: "true" },
        },
        "post-purchase": {
          mypolicy: { version: 99999, isAvailable: "true" },
          calculator: { version: 99999, isAvailable: "true" },
        },
      },
    },
  },
  registededUser: false,
  isFetching: false,
  isError: false,
};

function DataVersionReducer(state = initialState, action) {
  switch (action.type) {
    case allTypes.DATA_VERSION.SUCCESS:
      return {
        ...state,
        response: action.payload,
        isFetching: false,
        isError: false,
      };
    case allTypes.DATA_VERSION.FAIL:
      return {
        ...state,
        isError: action.payload,
        isFetching: false,
      };
    case allTypes.DATA_VERSION.REQUEST:
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case "IS_LOGGEDIN_USER":
      return {
        ...state,
        registededUser: action.payload,
      };
    case "RESET_ALL_LOADING":
      return {
        ...state,
        isFetching: false,
        isError: false,
      };

    default:
      return state;
  }
}

const persistConfig = {
  key: "dataVersion",
  storage,
};

const PersistedDataVersionReducer = persistReducer(
  persistConfig,
  DataVersionReducer
);

export { allTypes, DataVersionReducer, PersistedDataVersionReducer };
