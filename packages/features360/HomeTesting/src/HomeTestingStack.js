import React, { useEffect, useContext } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useSelector } from "react-redux";

import {
  HomeTesting,
  HomeTestingOnboarding,
  PatientInformation,
  DetailScreen,
  SelectMedicalInstitution,
  SelectDateTime,
  HomeTestingConfirmation,
  HomeTestingPaymentGateway,
  HomeTestingPaymentConfirmation,
} from "./screens";

import { Context, Provider } from "./options/context";
import * as Login from "@metlife-one/login";
import { StackActions } from "@react-navigation/native";

const Stack = createNativeStackNavigator();

const HomeTestingStacks = () => {
  const store = useSelector((state) => {
    return {
      homeTesting: state.homeTesting,
      dataVersion: state.dataVersion,
    };
  });

  const isFirstTimeAccess = store?.homeTesting?.isFirstTimeAccess;

  const {
    getAllTestLists,
    getAllPreviousTestLists,
    resetHomeTestingData,
    getRegionLists,
  } = useContext(Context);

  useEffect(() => {
    if (
      // parseInt(store.homeTesting?.response?.metadata?.last_updated) <
      // parseInt(
      //   store?.dataVersion?.response?.data?.features["360Health"][
      //     "home-testing"
      //   ].version
      // )
      true
    ) {
      getAllTestLists(
        {},
        {
          navigateTo: null,
        }
      );
    }
    getAllPreviousTestLists({}, {});

    resetHomeTestingData();
    getRegionLists({});
  }, []);

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}
      // initialRouteName="HomeTestingConfirmation"
    >
      {isFirstTimeAccess && (
        <Stack.Screen
          name="HomeTestingOnboarding"
          component={HomeTestingOnboarding}
        />
      )}

      <Stack.Screen name="HomeTesting" component={HomeTesting} />

      <Stack.Screen name="PatientInformation" component={PatientInformation} />

      <Stack.Screen
        name="SelectMedicalInstitution"
        component={SelectMedicalInstitution}
      />

      <Stack.Screen
        name="DetailScreen"
        component={DetailScreen}
        options={{
          gestureDirection: "horizontal",
        }}
      />

      <Stack.Screen name="SelectDateTime" component={SelectDateTime} />

      <Stack.Screen
        name="HomeTestingConfirmation"
        component={HomeTestingConfirmation}
      />
      <Stack.Screen
        name="HomeTestingPaymentConfirmation"
        component={HomeTestingPaymentConfirmation}
        options={{ gestureEnabled: false }}
      />

      <Stack.Screen
        name="HomeTestingPaymentGateway"
        component={HomeTestingPaymentGateway}
      />
    </Stack.Navigator>
  );
};

const HomeTestingStack = () => {
  return (
    <Provider>
      <HomeTestingStacks />
    </Provider>
  );
};

export default HomeTestingStack;
