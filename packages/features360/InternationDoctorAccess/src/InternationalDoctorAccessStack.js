import React, { useContext, useEffect } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useSelector } from "react-redux";

import * as Dashboard from "@metlife-one/dashboard";
import { useAuth } from "@metlife-apac/react-hooks";

import {
  InternationalDoctor,
  InternationalDoctorOnboarding,
  PatientInformation,
  DetailScreen,
  SelectDateTime,
  InternationalDoctorConfirmation,
  DescribeSymptoms,
  CompletedScreen,
  InternationalDoctorInit,
  SelectInternationalDoctor,
} from "./screens";

import { Context, Provider } from "./options/context";

const Stack = createNativeStackNavigator();

const InternationalDoctorAccessStacks = () => {
  const store = useSelector((state) => {
    return {
      internationalDoctor: state?.internationalDoctor,
    };
  });

  const isFirstTimeAccess = store?.internationalDoctor?.isFirstTimeAccess;

  const { profile } = useAuth();
  const { resetInternationalDoctorData } = useContext(Context);

  const notEligibile =
    profile?.healthSubscriptionLevel?.toUpperCase() !== "PREMIUM" &&
    profile?.healthSubscriptionLevel?.toUpperCase() !== "DIAMOND" &&
    profile?.healthSubscriptionLevel?.toUpperCase() !== "PREMIUM_PLUS";

  useEffect(() => {
    resetInternationalDoctorData();
  }, []);

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}
      initialRouteName={
        typeof profile?.healthSubscriptionLevel?.toUpperCase() == "undefined" ||
        notEligibile
          ? "InternationalDoctorInit"
          : undefined
      }
    >
      {isFirstTimeAccess && (
        <Stack.Screen
          name="InternationalDoctorOnboarding"
          component={InternationalDoctorOnboarding}
        />
      )}

      <Stack.Screen
        name="InternationalDoctor"
        component={InternationalDoctor}
      />

      <Stack.Screen
        name="DetailScreen"
        component={DetailScreen}
        options={{
          gestureDirection: "horizontal",
        }}
      />

      <Stack.Screen
        name="SelectInternationalDoctor"
        component={SelectInternationalDoctor}
      />

      <Stack.Screen name="PatientInformation" component={PatientInformation} />

      <Stack.Screen name="DescribeSymptoms" component={DescribeSymptoms} />

      <Stack.Screen name="SelectDateTime" component={SelectDateTime} />

      <Stack.Screen
        name="InternationalDoctorConfirmation"
        component={InternationalDoctorConfirmation}
      />

      <Stack.Screen
        name="CompletedScreen"
        component={CompletedScreen}
        options={{ gestureEnabled: false }}
      />
      <Stack.Screen
        name="InternationalDoctorInit"
        component={InternationalDoctorInit}
      />
    </Stack.Navigator>
  );
};

const InternationalDoctorAccessStack = () => {
  return (
    <Provider>
      <Dashboard.Provider>
        <InternationalDoctorAccessStacks />
      </Dashboard.Provider>
    </Provider>
  );
};

export default InternationalDoctorAccessStack;
