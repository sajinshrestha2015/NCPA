import { createStore, applyMiddleware, compose, combineReducers } from "redux";
import { persistStore, persistReducer } from "redux-persist";
import storage from "@react-native-async-storage/async-storage";
import thunk from "redux-thunk";
import logger from "redux-logger";

import * as AmbulanceServices from "@metlife-one/ambulanceservices";
import * as HomeTesting from "@metlife-one/hometesting";
import * as Dashboard from "@metlife-one/dashboard";
import * as PhysicalDoctor from "@metlife-one/physicaldoctor";
import * as TeleDoctor from "@metlife-one/teledoctor";
import * as VirtualDoctor from "@metlife-one/virtualdoctor";
import * as HomeMedicineDelivery from "@metlife-one/homemedicinedelivery";
import * as InternationalDoctor from "@metlife-one/internationaldoctoraccess";
import { PersistedDataVersionReducer as DataVersionReducer } from "./DataVersionReducer";

// import createTransform from "redux-persist/es/createTransform";
// import Flatted from "flatted";
const rootReducer = combineReducers({
  blank: (state = null) => state,
  ambulanceServices: AmbulanceServices.AmbulanceServiceReducer,
  homeTesting: HomeTesting.HomeTestingReducer,
  physicalDoctor: PhysicalDoctor.PhysicalDoctorReducer,
  teleDoctor: TeleDoctor.TeleDoctorReducer,
  virtualDoctor: VirtualDoctor.VirtualDoctorReducer,
  dashboard: Dashboard.DashboardReducer,
  dataVersion: DataVersionReducer,
  homeMedicineDelivery: HomeMedicineDelivery.HomeMedicineDeliveryReducer,
  internationalDoctor: InternationalDoctor.InternationalDoctorReducer,
});
// export const transformCircular = createTransform(
//   (inboundState, key) => Flatted.stringify(inboundState),
//   (outboundState, key) => Flatted.parse(outboundState)
// );

const persistConfig = {
  key: "root",
  storage,
  blacklist: [],
  //   transforms: [transformCircular],
};

// const persistedReducer = persistReducer(persistConfig, rootReducer);
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
const middleware = [];
const enhancers = [];

// if (__DEV__) {
//   const createDebugger = require('redux-flipper').default;
//   middleware.push(createDebugger());
// }
if (__DEV__) {
  middleware.push(logger);
}
middleware.push(thunk);
enhancers.push(applyMiddleware(...middleware));

const store = createStore(rootReducer, composeEnhancers(...enhancers));
const persistor = persistStore(store);
export { store, persistor };
