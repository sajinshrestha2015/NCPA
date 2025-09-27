import React, { useContext, useEffect } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useSelector } from "react-redux";

import {
  PatientInformation,
  SelectConsultationDate,
  SelectDoctor,
  SelectHospital,
  SelectMedicalSpecialty,
  ConfirmDetails,
  ConfirmationScreen,
  DescribeSymptoms,
  DetailScreen,
  PaymentMethod,
  PhysicalDoctorOnboarding,
} from "./screens";
import { Context, Provider } from "./options/context";

const Stack = createNativeStackNavigator();

const PhysicalDoctorStacks = () => {
  const store = useSelector((state) => {
    return {
      physicalDoctor: state.physicalDoctor,
      dataVersion: state.dataVersion,
    };
  });

  const isFirstTimeAccess = store?.physicalDoctor?.isFirstTimeAccess;

  const {
    getCommonHealthConcerns,
    specialityMedicalConcerns,
    resetPhysicalDoctorFormData,
  } = useContext(Context);

  useEffect(() => {
    getCommonHealthConcerns({}, {});
    specialityMedicalConcerns({}, {});

    resetPhysicalDoctorFormData();
  }, []);

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}
      // initialRouteName="PatientInformation"
    >
      {isFirstTimeAccess && (
        <Stack.Screen
          name="PhysicalDoctorOnboarding"
          component={PhysicalDoctorOnboarding}
          options={{
            gestureDirection: "horizontal",
          }}
        />
      )}

      <Stack.Screen
        name="SelectMedicalSpecialty"
        component={SelectMedicalSpecialty}
        options={{
          gestureDirection: "horizontal",
        }}
      />
      <Stack.Screen
        name="DetailScreen"
        component={DetailScreen}
        options={{
          gestureDirection: "horizontal",
        }}
      />
      <Stack.Screen
        name="SelectHospital"
        component={SelectHospital}
        options={{
          gestureDirection: "horizontal",
        }}
      />
      <Stack.Screen
        name="SelectDoctor"
        component={SelectDoctor}
        options={{
          gestureDirection: "horizontal",
        }}
      />
      <Stack.Screen
        name="PatientInformation"
        component={PatientInformation}
        options={{
          gestureDirection: "horizontal",
        }}
      />
      <Stack.Screen
        name="DescribeSymptoms"
        component={DescribeSymptoms}
        options={{
          gestureDirection: "horizontal",
        }}
      />
      <Stack.Screen
        name="SelectConsultationDate"
        component={SelectConsultationDate}
        options={{
          gestureDirection: "horizontal",
        }}
      />
      <Stack.Screen
        name="ConfirmDetails"
        component={ConfirmDetails}
        options={{
          gestureDirection: "horizontal",
        }}
      />
      <Stack.Screen
        name="PaymentMethod"
        component={PaymentMethod}
        options={{
          gestureDirection: "horizontal",
        }}
      />
      <Stack.Screen
        name="ConfirmationScreen"
        component={ConfirmationScreen}
        options={{
          gestureDirection: "horizontal",
        }}
      />
    </Stack.Navigator>
  );
};

const PhysicalDoctorStack = () => {
  return (
    <Provider>
      <PhysicalDoctorStacks />
    </Provider>
  );
};

export { PhysicalDoctorStack };
