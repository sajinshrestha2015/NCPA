import React, { useEffect } from "react";
import { useSelector } from "react-redux";

import * as AmbulanceServices from "@metlife-one/ambulanceservices/src";

import { Provider } from "./options/context";
import { Dashboard } from "./screens";

const Dashboard360H = ({ navigation, route }) => {
  const store = useSelector((state) => {
    return {
      dashboard: state.dashboard,
    };
  });

  const isFirstTimeAccess = store?.dashboard?.isFirstTimeAccess;

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      if (isFirstTimeAccess) {
        navigation.navigate("Health360Onboarding");
      }
    });

    return unsubscribe;
  }, [navigation, isFirstTimeAccess]);

  if (isFirstTimeAccess) {
    return null;
  }

  return (
    <Provider>
      <AmbulanceServices.Provider>
        <Dashboard navigation={navigation} route={route} />
      </AmbulanceServices.Provider>
    </Provider>
  );
};
export default Dashboard360H;
