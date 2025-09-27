import React, { useEffect, useContext } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useSelector } from "react-redux";

import { Provider } from "./options/context";
import {
  HomeMedicineDeliveryInit,
  HomeMedicineDeliveryOnboarding,
  MedicineDeliveryDashboard,
} from "./screens";
import { useAuth } from "@metlife-apac/react-hooks";
const Stack = createNativeStackNavigator();

const HomeMedicineDeliveryStacks = (props) => {
  const store = useSelector((state) => {
    return {
      homeMedicineDelivery: state?.homeMedicineDelivery,
    };
  });

  const isFirstTimeAccess = store?.homeMedicineDelivery?.isFirstTimeAccess;
  const { profile } = useAuth();
  const notEligibile =
    // profile?.healthSubscriptionLevel?.toUpperCase() == "STANDARD" ||
    profile?.healthSubscriptionLevel?.toUpperCase() == "";

  // const { getAllTestLists, getAllPreviousTestLists, resetHomeTestingData } =
  //   useContext(Context);

  // useEffect(() => {
  //   if (
  //     parseInt(store.homeTesting?.response?.metadata?.lastUpdated) <
  //     parseInt(
  //       store?.dataVersion?.response?.data?.features["360Health"]["home-testing"]
  //         .version
  //     )
  //   ) {
  //     getAllTestLists(
  //       {},
  //       {
  //         navigateTo: null,
  //       }
  //     );
  //     getAllPreviousTestLists({}, {});
  //   }

  //   resetHomeTestingData();
  // }, []);

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}
      initialRouteName={
        typeof profile?.healthSubscriptionLevel?.toUpperCase() == "undefined"
          ? "HomeMedicineDeliveryInit"
          : undefined
      }
    >
      {isFirstTimeAccess && (
        <Stack.Screen
          name="HomeMedicineDeliveryOnboarding"
          component={HomeMedicineDeliveryOnboarding}
        />
      )}

      <Stack.Screen
        name="MedicineDeliveryDashboard"
        component={() => (
          <MedicineDeliveryDashboard {...props}></MedicineDeliveryDashboard>
        )}
      />
      <Stack.Screen
        name="HomeMedicineDeliveryInit"
        component={HomeMedicineDeliveryInit}
      />
    </Stack.Navigator>
  );
};

const HomeMedicineDeliveryStack = (props) => {
  return (
    <Provider>
      <HomeMedicineDeliveryStacks {...props} />
    </Provider>
  );
};

export default HomeMedicineDeliveryStack;
