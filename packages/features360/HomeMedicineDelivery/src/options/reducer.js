import { myTypes } from "./adaptor";
import { persistReducer } from "redux-persist";
import storage from "@react-native-async-storage/async-storage";

export const initialState = {
  isFirstTimeAccess: true,
};

export const Reducer = (state = initialState, action) => {
  switch (action.type) {
    case myTypes.SET_FIRST_TIME_ACCESS: {
      return {
        ...state,
        isFirstTimeAccess: false,
      };
    }
    default:
      return state;
  }
};

const persistConfig = {
  key: "homeMedicineDelivery",
  storage,
  whitelist: ["isFirstTimeAccess"],
};

export const HomeMedicineDeliveryReducer = persistReducer(
  persistConfig,
  Reducer
);
