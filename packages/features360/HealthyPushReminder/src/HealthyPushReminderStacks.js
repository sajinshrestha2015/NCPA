import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  HealthyPushReminderList,
  ExerciseReminder,
  DrinkWaterReminder,
  EditDrinkWaterReminder,
  WaterIntakeHistory,
  MedicineReminder,
  AddMedicine,
  EditMedicineReminder,
  HealthyPushReminderInit,
} from "./screens";
import { useAuth } from "@metlife-apac/react-hooks";
import { WalkReminder } from "./screens/WalkReminder";
const Stack = createNativeStackNavigator();

export const HealthyPushReminderStacks = () => {
  const { profile } = useAuth();
  const notEligibile =
    // profile?.healthSubscriptionLevel?.toUpperCase() == "STANDARD" ||
    profile?.healthSubscriptionLevel?.toUpperCase();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName={
        typeof notEligibile == "undefined"
          ? "HealthyPushReminderInit"
          : undefined
      }
    >
      <Stack.Screen
        name="HealthyPushReminderList"
        component={HealthyPushReminderList}
      />
      <Stack.Screen name="ExerciseReminder" component={ExerciseReminder} />
      <Stack.Screen name="WalkReminder" component={WalkReminder} />
      <Stack.Screen name="DrinkWaterReminder" component={DrinkWaterReminder} />
      <Stack.Screen
        name="EditDrinkWaterReminder"
        component={EditDrinkWaterReminder}
      />
      <Stack.Screen name="WaterIntakeHistory" component={WaterIntakeHistory} />
      <Stack.Screen name="MedicineReminder" component={MedicineReminder} />
      <Stack.Screen name="AddMedicine" component={AddMedicine} />
      <Stack.Screen
        name="EditMedicineReminder"
        component={EditMedicineReminder}
      />
      <Stack.Screen
        name="HealthyPushReminderInit"
        component={HealthyPushReminderInit}
      />
    </Stack.Navigator>
  );
};

export default HealthyPushReminderStacks;
