import React, { useEffect, useContext } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useSelector } from "react-redux";

import * as Dashboard from "@metlife-one/dashboard";
import { useAuth } from "@metlife-apac/react-hooks";

import {
  VirtualDoctorInit,
  VirtualDoctorOnboarding,
  VirtualDoctorAccess,
  SelectVirtualDoctor,
  PatientInformation,
  DetailScreen,
  SelectDateTime,
  VirtualDoctorConfirmation,
  DescribeSymptoms,
  VirtualDoctorPaymentGateway,
} from "./screens";
import { VirtualDoctorPaymentConfirmation } from "./screens/VirtualDoctorPaymentConfirmation";

import { Context, Provider } from "./options/context";

const Stack = createNativeStackNavigator();

const VirtualDoctorStacks = () => {
  const store = useSelector((state) => {
    return {
      virtualDoctor: state?.virtualDoctor,
    };
  });

  const isFirstTimeAccess = store?.virtualDoctor?.isFirstTimeAccess;

  const { profile } = useAuth();
  const {
    resetVirtualDoctorData,
    getAllTestLists,
    specialityMedicalConcerns,
    getAllPreviousTestLists,
  } = useContext(Context);

  const notEligibile =
    profile?.healthSubscriptionLevel.toUpperCase() !== "PREMIUM" &&
    profile?.healthSubscriptionLevel.toUpperCase() !== "DIAMOND" &&
    profile?.healthSubscriptionLevel?.toUpperCase() !== "PREMIUM_PLUS";

  useEffect(() => {
    {
      getAllTestLists(
        {},
        {
          navigateTo: null,
        }
      );
      getAllPreviousTestLists({}, {});
      specialityMedicalConcerns({}, {});
    }

    resetVirtualDoctorData();
  }, []);

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}
      initialRouteName={
        typeof profile?.healthSubscriptionLevel == "undefined" || notEligibile
          ? "VirtualDoctorInit"
          : undefined
      }
    >
      {isFirstTimeAccess && (
        <Stack.Screen
          name="VirtualDoctorOnboarding"
          component={VirtualDoctorOnboarding}
        />
      )}

      <Stack.Screen
        name="VirtualDoctorAccess"
        component={VirtualDoctorAccess}
      />
      <Stack.Screen
        name="DetailScreen"
        component={DetailScreen}
        options={{
          gestureDirection: "horizontal",
        }}
      />
      <Stack.Screen
        name="SelectVirtualDoctor"
        component={SelectVirtualDoctor}
      />
      <Stack.Screen name="PatientInformation" component={PatientInformation} />
      <Stack.Screen name="DescribeSymptoms" component={DescribeSymptoms} />
      <Stack.Screen name="SelectDateTime" component={SelectDateTime} />
      <Stack.Screen
        name="VirtualDoctorConfirmation"
        component={VirtualDoctorConfirmation}
      />
      <Stack.Screen
        name="VirtualDoctorPaymentGateway"
        component={VirtualDoctorPaymentGateway}
      />

      <Stack.Screen
        name="VirtualDoctorPaymentConfirmation"
        component={VirtualDoctorPaymentConfirmation}
      />
      <Stack.Screen name="VirtualDoctorInit" component={VirtualDoctorInit} />
    </Stack.Navigator>
  );
};

const VirtualDoctorStack = () => {
  return (
    <Provider>
      <Dashboard.Provider>
        <VirtualDoctorStacks />
      </Dashboard.Provider>
    </Provider>
  );
};

export default VirtualDoctorStack;
