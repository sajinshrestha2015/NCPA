import React, { useEffect, useContext } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useSelector } from "react-redux";

import * as Dashboard from "@metlife-one/dashboard";
import { useAuth } from "@metlife-apac/react-hooks";

import {
  TeleDoctor,
  TeleDoctorOnboarding,
  PatientInformation,
  DetailScreen,
  SelectDateTime,
  TeleDoctorConfirmation,
  TeleDoctorPaymentGateway,
  TeleDoctorPaymentConfirmation,
  SelectDoctor,
  Symptoms,
  EligibilityCheck,
} from "./screens";

import { Context, Provider } from "./options/context";

const Stack = createNativeStackNavigator();

const TeleDoctorStacks = () => {
  const store = useSelector((state) => {
    return {
      teleDoctor: state.teleDoctor,
      dataVersion: state.dataVersion,
    };
  });

  const isFirstTimeAccess = store?.teleDoctor?.isFirstTimeAccess;

  const { getAllTestLists, getAllPreviousTestLists, resetTeleDoctorData } =
    useContext(Context);

  const { profile } = useAuth();

  const notEligibile =
    // profile?.healthSubscriptionLevel?.toUpperCase() == "STANDARD" ||
    profile?.healthSubscriptionLevel?.toUpperCase() == "BASIC";

  useEffect(() => {
    if (
      // parseInt(store.teleDoctor?.response?.metadata?.last_updated) <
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
      getAllPreviousTestLists({}, {});
    }

    resetTeleDoctorData();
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
          ? "EligibilityCheck"
          : undefined
      }
    >
      {isFirstTimeAccess && (
        <Stack.Screen
          name="TeleDoctorOnboarding"
          component={TeleDoctorOnboarding}
        />
      )}
      {/*  
      
      {isFirstTimeAccess && (
        <Stack.Screen
          name="TeleDoctorOnboarding"
          component={TeleDoctorOnboarding}
          options={{
            gestureDirection: "horizontal",
          }}
        />
      )}
  */}
      <Stack.Screen name="TeleDoctor" component={TeleDoctor} />
      <Stack.Screen name="PatientInformation" component={PatientInformation} />
      <Stack.Screen name="SelectDoctor" component={SelectDoctor} />
      <Stack.Screen
        name="DetailScreen"
        component={DetailScreen}
        options={{
          gestureDirection: "horizontal",
        }}
      />
      <Stack.Screen name="SelectDateTime" component={SelectDateTime} />
      <Stack.Screen name="Symptoms" component={Symptoms} />
      <Stack.Screen
        name="TeleDoctorConfirmation"
        component={TeleDoctorConfirmation}
      />
      <Stack.Screen
        name="TeleDoctorPaymentConfirmation"
        component={TeleDoctorPaymentConfirmation}
      />
      <Stack.Screen
        name="TeleDoctorPaymentGateway"
        component={TeleDoctorPaymentGateway}
      />

      <Stack.Screen name="EligibilityCheck" component={EligibilityCheck} />
    </Stack.Navigator>
  );
};

const TeleDoctorStack = () => {
  return (
    <Provider>
      <Dashboard.Provider>
        <TeleDoctorStacks />
      </Dashboard.Provider>
    </Provider>
  );
};

export default TeleDoctorStack;
