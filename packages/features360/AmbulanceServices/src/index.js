import React, { useEffect, useContext } from "react";
import { AmbulanceServices } from "./screens/AmbulanceServices";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Context, Provider } from "./options/context";
import { useSelector } from "react-redux";
import * as Dashboard from "../../Dashboard/src/";
const Stack = createNativeStackNavigator();

export * from "./options/adaptor";
export * from "./options/context";
export * from "./options/reducer";
const AmbulanceStacks = () => {
  const store = useSelector((state) => {
    return {
      ambulanceServices: state.ambulanceServices,
      dataVersion: state.dataVersion,
    };
  });
  const { getAmbulanceLists } = useContext(Context);

  useEffect(() => {
    if (
      parseInt(store.dashboard?.response?.metadata?.last_updated) <
      parseInt(
        store?.dataVersion?.response?.data?.features["360Health"].region
          ?.version
      )
    ) {
      //20221211 refers to data from version API
      getRegionLists({});
    }

    if (
      parseInt(store.ambulanceServices?.response?.metadata?.last_updated) <
      parseInt(
        store?.dataVersion?.response?.data?.features["360Health"].ambulance
          ?.version
      )
    ) {
      getAmbulanceLists(
        {},
        {
          navigateTo: null,
        }
      );
    }
    // StatusBar.setHidden(true);
  }, []);
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="AmbulanceServicesHome"
        component={AmbulanceServices}
        options={{ title: "360 Dashboard", headerShown: false }}
      ></Stack.Screen>
    </Stack.Navigator>
  );
};
const AmbulanceStack = () => (
  <Provider>
    <Dashboard.Provider>
      <AmbulanceStacks></AmbulanceStacks>
    </Dashboard.Provider>
  </Provider>
);
export { AmbulanceServices, AmbulanceStack };
