import React, { useEffect, useState } from "react";
import { ActivityIndicator, LogBox, AppState, Linking } from "react-native";
import { NavigationContainer, useNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Toast from "react-native-toast-message";
import BackgroundTimer from "react-native-background-timer";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Redux & Stores
import { Provider as PolicyProvider } from "../../features/MyPolicy/Stores/policy";
import { Provider as DashboardProvider, myTypes } from "@metlife-one/dashboard";
import { useDispatch, useSelector } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";
import { persistor, store } from "./redux/createStore";
import { AllActions } from "@metlife-apac/react-context-actions";
import { allTypes } from "./redux/DataVersionReducer";

// Biometrics & Authentication
import {
  BiometricsProvider,
  AuthProvider,
  useAuth,
} from "@metlife-apac/react-hooks";
import { Consent } from "@adobe/react-native-aepedgeconsent";
// 360Health
import { HomeTestingStack } from "@metlife-one/hometesting";
import { TeleDoctorStack } from "@metlife-one/teledoctor";
import { AmbulanceStack } from "@metlife-one/ambulanceservices";
import { InternationalDoctorAccessStack } from "@metlife-one/internationaldoctoraccess";
import { PhysicalDoctorStack } from "@metlife-one/physicaldoctor";
import { VirtualDoctorStack } from "@metlife-one/virtualdoctor";
import { InsurancePlans } from "@metlife-one/insuranceplans";
import { Health360Onboarding, Health360Details } from "@metlife-one/dashboard";
import {
  HealthyPushReminderStack,
  createTables,
  deleteFromTables,
  deleteOldData,
  deviceReminderLimit,
  reminderEnum,
  removePrevAndSetNewReminders,
  selectTables,
  tableEnum,
} from "@metlife-one/healthypushreminder";
import { useAsyncStorage } from "@react-native-async-storage/async-storage";

// Premium Calculator
import {
  Summary,
  PremiumCalculatorLanding,
  ProductDetail,
  SBAA,
  EPP,
  DPS,
  ContactDetails,
  Success,
  LifeShield,
  LifeCare,
  LifeCareSummary,
  LifeShieldSummary,
  SBAASummary,
  DPSSummary,
  EPPSummary,
  EndowmentSummary,
  Endowment,
} from "@metlife-one/premiumcalculator";
import { Settings } from "react-native-fbsdk-next";
// Become An Agent
import {
  BecomeAgent,
  BecomeAgentSuccess,
  FillDetailsAgent,
} from "@metlife-one/becomeagent";

// Support
import {
  SupportFAQ,
  FAQPage,
  WriteToUs,
  WriteToUsSuccess,
  OfficeAddress,
} from "@metlife-one/support";

// My Insurance & My Policy
import {
  MyPolicyList,
  PolicyDetails,
  PaymentHistory,
  ContactAnAgent,
  PremiumPaymentList,
} from "@metlife-one/mypolicy";

// Notification Center
import {
  NotificationCenter,
  NotificationDetails,
} from "@metlife-one/notification";

import { isEmpty } from "lodash";

// About MetLife
import { AboutMetLife, AboutMetLifeDetails } from "@metlife-one/about-metlife";

// My Life Card
import { MyLifeCard, MyLifeCardEntry } from "@metlife-one/mylifecard";

// Login & Registration
import {
  RegistrationSuccess,
  UpdateMobileNumberSuccess,
} from "@metlife-one/registration";
import { ForgotPasswordSuccess } from "@metlife-one/login";
import { ToastProvider } from "react-native-toast-notifications";
//binah ai
import {
  BinahCamera,
  BinahStepOne,
  BinahStepTwo,
  BinahStepThree,
  ScanResult,
  BinahLanding,
  BinahSuccess,
} from "@metlife-one/binahai";

//Profile
import {
  Profile,
  ChangePassword,
  EnterNewPassword,
  TermsAndPrivacy,
  ChangePasswordSuccess,
} from "@metlife-one/profile";

// Components
import { ToastPopup } from "@metlife-one/toastpopup";
import { BottomNavigator } from "@metlife-one/bottomnavigator";
import { HomeMedicineDeliveryStack } from "@metlife-one/homemedicinedelivery";

import { TimeoutModal } from "@metlife-one/timeoutmodal";
import { TakeTourPreLoggedIn, TakeTourLoggedIn } from "@metlife-one/taketour";

//React Query
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
LogBox.ignoreLogs(["Warning: ..."]); // Ignore log notification by message
LogBox.ignoreAllLogs(); //Ignore all log notifications
import Config from "react-native-config";
import { reminderActionTypes } from "./redux/ReminderQuotes";
import { bulkInsert } from "@metlife-one/healthypushreminder/src/options/sqliteDatabase/insertIntoTables";
import notifee from "@notifee/react-native";
import { Button } from "@metlife-one/button";
const Stack = createNativeStackNavigator();

const queryClient = new QueryClient();

export const navigationRef = React.createRef();

export function isNavigationReady() {
  return navigationRef.current && navigationRef.current.getRootState;
}
async function permissionUpdate() {
  const permissionData = await notifee.requestPermission();
}

export const scheduleRemainingReminders = async (profile = null) => {
  const theProfile =
    profile == null
      ? JSON.parse(await AsyncStorage.getItem("@AuthData"))
      : profile;
  const res = await notifee.getTriggerNotifications("scheduled");
  // Schedule notification in remaining slots
  const allocatedSlot = deviceReminderLimit - res?.length;
  // __DEV__ && console.log("ALLOCATED SLoted", allocatedSlot);
  if (allocatedSlot < deviceReminderLimit) {
    try {
      // __DEV__ && console.log(theProfile, "profileprofileprofileprofileprofile");
      // Select notifications ordered by date and remaining reminder slot to schedule notification without deleting the previously set reminder.
      if (theProfile?.userName) {
        await removePrevAndSetNewReminders(theProfile?.userName);
      }
    } catch (err) {
      // __DEV__ && console.log("err", err);
    }
  }
};

const linking = {
  prefixes: [
    "https://rahulshakya.info.np",
    "rahulshakya://rahulshakya.info.np",
    "onebymetnp://",
  ],
  config: {
    screens: {
      // TimeoutModal: {
      //   path: "TimeoutModal".toLowerCase(),
      // },
      // TakeTourLoggedIn: {
      //   path: "TakeTourLoggedIn".toLowerCase(),
      // },
      // TakeTourPreLoggedIn: {
      //   path: "TakeTourPreLoggedIn".toLowerCase(),
      // },
      BottomNavigator: {
        path: "BottomNavigator".toLowerCase(),
        screens: {
          Home: {
            path: "Home".toLowerCase(),
            parse: {
              dataById: (item) => {
                // __DEV__ && console.log("______________parse", item);
              },
            },
            stringify: {
              dataById: (item) => {
                // __DEV__ && console.log("______________stringify", item);
              },
            },
          },
          "My Insurance": {
            path: "My Insurance".toLowerCase(),
          },
          "360Health": {
            path: "360Health".toLowerCase(),
          },
          Support: {
            path: "Support".toLowerCase(),
          },
        },
      },
      // RegistrationSuccess: {
      //   path: "RegistrationSuccess".toLowerCase(),
      // },
      // UpdateMobileNumberSuccess: {
      //   path: "UpdateMobileNumberSuccess".toLowerCase(),
      // },
      // BecomeAgent: { path: "BecomeAgent".toLowerCase() },
      // FillDetailsAgent: {
      //   path: "FillDetailsAgent".toLowerCase(),
      // },
      // BecomeAgentSuccess: {
      //   path: "BecomeAgentSuccess".toLowerCase(),
      // },
      // PremiumLanding: {
      //   path: "PremiumLanding".toLowerCase(),
      // },
      // Summary: { path: "Summary".toLowerCase() },
      // ProductDetail: {
      //   path: "ProductDetail".toLowerCase(),
      // },
      // SBAA: { path: "SBAA".toLowerCase() },
      // LifeShield: { path: "LifeShield".toLowerCase() },
      // LifeCare: { path: "LifeCare".toLowerCase() },
      // ContactDetails: {
      //   path: "ContactDetails".toLowerCase(),
      // },
      // EPP: { path: "EPP".toLowerCase() },
      // DPS: { path: "DPS".toLowerCase() },
      // Success: { path: "Success".toLowerCase() },
      // LifeShieldSummary: {
      //   path: "LifeShieldSummary".toLowerCase(),
      // },
      // SBAASummary: { path: "SBAASummary".toLowerCase() },
      // DPSSummary: { path: "DPSSummary".toLowerCase() },
      // LifeCareSummary: {
      //   path: "LifeCareSummary".toLowerCase(),
      // },
      // EPPSummary: { path: "EPPSummary".toLowerCase() },
      // NotificationCenter: {
      //   path: "NotificationCenter".toLowerCase(),
      // },
      // NotificationDetails: {
      //   path: "NotificationDetails".toLowerCase(),
      // },
      BinahCamera: { path: "BinahCamera".toLowerCase() },
      BinahStepOne: {
        path: "BinahStepOne".toLowerCase(),
      },
      BinahStepTwo: {
        path: "BinahStepTwo".toLowerCase(),
      },
      BinahStepThree: {
        path: "BinahStepThree".toLowerCase(),
      },
      // ScanResult: { path: "ScanResult".toLowerCase() },
      BinahSuccess: {
        path: "BinahSuccess".toLowerCase(),
      },
      // Profile: { path: "Profile".toLowerCase() },
      // ChangePassword: {
      //   path: "ChangePassword".toLowerCase(),
      // },
      // EnterNewPassword: {
      //   path: "EnterNewPassword".toLowerCase(),
      // },
      // ChangePasswordSuccess: {
      //   path: "ChangePasswordSuccess".toLowerCase(),
      // },
      // TermsAndPrivacy: {
      //   path: "TermsAndPrivacy".toLowerCase(),
      // },
      // MyPolicyList: {
      //   path: "MyPolicyList".toLowerCase(),
      // },
      // PolicyDetails: {
      //   path: "PolicyDetails".toLowerCase(),
      // },
      // PaymentHistory: {
      //   path: "PaymentHistory".toLowerCase(),
      // },
      // ContactAnAgent: {
      //   path: "ContactAnAgent".toLowerCase(),
      // },
      // PremiumPaymentList: {
      //   path: "PremiumPaymentList".toLowerCase(),
      // },
      // Health360Onboarding: {
      //   path: "Health360Onboarding".toLowerCase(),
      // },
      // Health360Details: {
      //   path: "Health360Details".toLowerCase(),
      // },
      // AmbulanceServices: {
      //   path: "AmbulanceServices".toLowerCase(),
      // },
      // HomeTestingStack: {
      //   path: "HomeTestingStack".toLowerCase(),
      // },
      // TeleDoctorStack: {
      //   path: "TeleDoctorStack".toLowerCase(),
      // },
      // PhysicalDoctor: {
      //   path: "PhysicalDoctor".toLowerCase(),
      // },
      // InternationalDoctorAccess: {
      //   path: "InternationalDoctorAccess".toLowerCase(),
      // },
      // VirtualDoctor: {
      //   path: "VirtualDoctor".toLowerCase(),
      // },
      // HomeMedicineDelivery: {
      //   path: "HomeMedicineDelivery".toLowerCase(),
      // },
      BinahLanding: {
        path: "BinahLanding".toLowerCase(),
      },
      // HealthyPushReminder: {
      //   path: "HealthyPushReminder".toLowerCase(),
      // },
      // SupportFAQ: { path: "SupportFAQ".toLowerCase() },
      // FAQPage: { path: "FAQPage".toLowerCase() },
      // WriteToUs: { path: "WriteToUs".toLowerCase() },
      // WriteToUsSuccess: {
      //   path: "WriteToUsSuccess".toLowerCase(),
      // },
      // OfficeAddress: {
      //   path: "OfficeAddress".toLowerCase(),
      // },
      // MyLifeCardEntry: {
      //   path: "MyLifeCardEntry".toLowerCase(),
      // },
      // MyLifeCard: { path: "MyLifeCard".toLowerCase() },
      // AboutMetLife: {
      //   path: "AboutMetLife".toLowerCase(),
      // },
      // AboutMetLifeDetails: {
      //   path: "AboutMetLifeDetails".toLowerCase(),
      // },
      // InsurancePlans: {
      //   path: "InsurancePlans".toLowerCase(),
      // },
      // ForgotPasswordSuccess: {
      //   path: "ForgotPasswordSuccess".toLowerCase(),
      // },
    },
  },
};

const App = () => {
  useEffect(() => {
    permissionUpdate();
  }, []);
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <AuthProvider>
          <BiometricsProvider>
            <PersistGate
              loading={<ActivityIndicator size="small" color="#000" />}
              persistor={persistor}
            >
              <PolicyProvider>
                <DashboardProvider>
                  <ToastProvider
                    style={{ zIndex: 9999 }}
                    textStyle={{ zIndex: 9999, fontSize: 8 }}
                  >
                    <NavigationContainer linking={linking} ref={navigationRef}>
                      <AppNavigator />
                    </NavigationContainer>
                  </ToastProvider>
                  <ToastPopup ref={(ref) => Toast.setRef(ref)} />
                </DashboardProvider>
              </PolicyProvider>
            </PersistGate>
          </BiometricsProvider>
        </AuthProvider>
      </Provider>
    </QueryClientProvider>
  );
};

export const AppNavigator = () => {
  const { isLoggedIn, profile } = useAuth();
  const navigation = useNavigation();
  const actions = useDispatch();

  const store = useSelector((state) => {
    return {
      blank: state.blank,
      dashboard: state.dashboard,
      dataVersion: state.dataVersion,
    };
  });

  const isFirstTime360Health = store?.dashboard?.isFirstTimeAccess || false;
  const [initialScreen, setInitialScreen] = useState();
  const [lastActivityTimestamp, setLastActivityTimestamp] = useState(
    Date.now()
  );
  const { getItem: getSplashCard } = useAsyncStorage("@taketour_slider");
  const { getItem: getProfile } = useAsyncStorage("@AuthData");
  const { getItem: getLoginIntroCard } = useAsyncStorage("@intro_slider");
  const { getItem: getPersonalizedExp } = useAsyncStorage(
    "@personalized_experience"
  );

  useEffect(() => {
    let consents = { consents: { collect: { val: "y" } } };
    Consent.update(consents);
    const getLastActive = async () => {
      const currentTime = Date.now();
      const lastActive = await AsyncStorage.getItem("@LastActive");
      if (lastActive && currentTime - +lastActive >= 30 * 60 * 1000) {
        navigation.navigate("TimeoutModal");
      }
    };
    if (isLoggedIn) {
      getLastActive();
    }
  }, [isLoggedIn]);

  useEffect(() => {
    if (isLoggedIn) {
      const timer = BackgroundTimer.runBackgroundTimer(() => {
        const currentTime = Date.now();
        const inactiveTime = currentTime - lastActivityTimestamp;
        if (inactiveTime >= 30 * 60 * 1000) {
          navigation.navigate("TimeoutModal");
        }
      }, 1000);
      return () => {
        BackgroundTimer.stopBackgroundTimer(timer);
      };
    }
  }, [lastActivityTimestamp, isLoggedIn]);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active" && isLoggedIn) {
        setLastActivityTimestamp(Date.now());
      } else if (state === "background" && isLoggedIn) {
        setLastActivityTimestamp(Date.now());
        AsyncStorage.setItem("@LastActive", JSON.stringify(Date.now()));
      }
    });
    return () => {
      subscription.remove();
    };
  }, [isLoggedIn]);

  useEffect(() => {
    Settings.setAdvertiserTrackingEnabled(true);
    Promise.allSettled([
      getSplashCard(),
      getProfile(),
      getLoginIntroCard(),
      getPersonalizedExp(),
    ])
      .then((result) => {
        const [splashCard, profile, loginIntro, personalizedExp] = result;
        const personalizedExpValue = JSON.parse(personalizedExp?.value);
        if (!splashCard?.value && !profile?.value) {
          return setInitialScreen("TakeTourPreLoggedIn");
        }
        if (profile?.value && (!loginIntro?.value || !personalizedExpValue)) {
          return setInitialScreen("TakeTourLoggedIn");
        }
        setInitialScreen("BottomNavigator");
      })
      .catch((error) => {
        // __DEV__ && console.log("check promis reject", error);
        setInitialScreen("BottomNavigator");
      });
  }, []);

  const deletePrevAndInsertNewReminderQuotes = async (reminderQuotes) => {
    try {
      await deleteFromTables(tableEnum.reminderQuotes);
      await bulkInsert(reminderQuotes, tableEnum.reminderQuotes);
      return "success";
    } catch (error) {
      throw error;
    }
  };
  const getQuoteType = (id) => {
    switch (id) {
      case "Exercise Reminder":
        return reminderEnum.exercise + "-reminder";
      case "Drink Water Reminder & Tracker":
        return reminderEnum.drinkwater + "-reminder";
      case "Medicine Reminder & Tracker":
        return reminderEnum.medicineIntake + "-reminder";
      case "Stand Up & Walk Reminder":
        return reminderEnum.standupandwalk + "-reminder";
      case "1":
        return reminderEnum.exercise + "-reminder";
      case "2":
        return reminderEnum.standupandwalk + "-reminder";
      case "3":
        return reminderEnum.drinkwater + "-reminder";
      case "4":
        return reminderEnum.medicineIntake + "-reminder";
      default:
        return reminderEnum.exercise + "-reminder";
    }
  };

  const compareDataVersionReminderQuotes = async () => {
    try {
      const reminderQuotes = await selectTables(
        tableEnum.reminderQuotes,
        false,
        false,
        1
      );

      if (
        reminderQuotes.length === 0 ||
        (reminderQuotes.length > 0 &&
          parseInt(
            store?.dataVersion?.response?.data?.features["360Health"].quotes
              ?.version
          ) > parseInt(reminderQuotes[0].updated_at))
      ) {
        // function to call healthy push reminder API
        AllActions(actions, {
          payload: {},
          options: {
            baseUrl: Config.API_URL,
            method: "get",
            endPoint: "/healthy-push-reminder-backend/quotes/metadata",
            types: reminderActionTypes.GET_REMINDER_QUOTES,
            onSuccess: async (res) => {
              const { data, metadata } = res?.data;
              const newData =
                Array.isArray(data) &&
                data.map((itm) => {
                  return {
                    quote_id: Number(itm?.quote_id),
                    quote_type: getQuoteType(itm?.quote_type),
                    quote_desc: itm?.quote_desc,
                    status: itm?.status,
                    updated_at: metadata?.lastUpdated,
                    is_previous: 0,
                  };
                });
              try {
                await deletePrevAndInsertNewReminderQuotes(newData);

                // if (profile?.userName) {
                //   // Remove all upcoming reminder and replace with new quote available
                //   await removePrevAndSetNewReminders(profile?.userName || "");
                // }
              } catch (error) {
                // __DEV__ && console.log("err", error);
              }
            },
            onFailure: (err) => {
              // __DEV__ && console.log("delete err", err);
            },
          },
        });
      } else {
        // if (profile?.userName) {
        //   await removePrevAndSetNewReminders(profile?.userName || "");
        // }
      }
    } catch (err) {
      // __DEV__ && console.log("err", err);
    }
  };
  useEffect(() => {
    AllActions(actions, {
      payload: {},
      options: {
        // baseUrl: "https://aggregator.peacenepal.com/",
        // method: "get",
        // endPoint: "ambulance-service/public/api/services/ambulance/v1/version",
        baseUrl: Config.API_URL,
        method: "get",
        endPoint: "/app/app-data",
        types: allTypes.DATA_VERSION,
        onSuccess: (res) => {},
      },
    });

    // Healthy push reminder quotes
    createTables(tableEnum.reminderQuotes);
    // check data version and insert or update healthy push reminder quotes
    compareDataVersionReminderQuotes();
  }, []);
  const navigateTo = async () => {
    const nav = await AsyncStorage.getItem("@Navigation");
    await AsyncStorage.removeItem("@Navigation");
    if (profile?.userName) {
      if (nav != null) {
        navigationRef.current.navigate("HealthyPushReminder", {
          screen: nav,
        });
      }
    }
    return nav;
  };

  useEffect(() => {
    actions({
      type: myTypes.SET_SUBSCRIBER_ID,
      payload: profile?.userName,
    });
    deleteOldData(() => {
      if (profile?.userName) {
        removePrevAndSetNewReminders(profile?.userName);
      }
    });
    navigateTo();
  }, [profile?.userName]);

  if (!initialScreen) return null;

  return (
    <Stack.Navigator
      initialRouteName={initialScreen}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="TimeoutModal" component={TimeoutModal} />
      <Stack.Screen name="TakeTourLoggedIn" component={TakeTourLoggedIn} />
      <Stack.Screen
        name="TakeTourPreLoggedIn"
        component={TakeTourPreLoggedIn}
      />
      <Stack.Screen
        options={{
          gestureEnabled: false,
        }}
        name="BottomNavigator"
        component={BottomNavigator}
      />
      <Stack.Group>
        <Stack.Screen
          name="RegistrationSuccess"
          component={RegistrationSuccess}
        />
        <Stack.Screen
          name="UpdateMobileNumberSuccess"
          component={UpdateMobileNumberSuccess}
        />
      </Stack.Group>
      <Stack.Group>
        <Stack.Screen name="BecomeAgent" component={BecomeAgent} />
        <Stack.Screen name="FillDetailsAgent" component={FillDetailsAgent} />
        <Stack.Screen
          name="BecomeAgentSuccess"
          component={BecomeAgentSuccess}
        />
      </Stack.Group>
      <Stack.Group>
        <Stack.Screen
          name="PremiumLanding"
          component={PremiumCalculatorLanding}
        />
        <Stack.Screen name="Summary" component={Summary} />
        <Stack.Screen name="ProductDetail" component={ProductDetail} />
        <Stack.Screen name="SBAA" component={SBAA} />
        <Stack.Screen name="LifeShield" component={LifeShield} />
        <Stack.Screen name="LifeCare" component={LifeCare} />
        <Stack.Screen name="ContactDetails" component={ContactDetails} />
        <Stack.Screen name="EPP" component={EPP} />
        <Stack.Screen name="DPS" component={DPS} />
        <Stack.Screen name="Endowment" component={Endowment} />

        <Stack.Screen name="Success" component={Success} />
        <Stack.Screen name="LifeShieldSummary" component={LifeShieldSummary} />
        <Stack.Screen name="SBAASummary" component={SBAASummary} />
        <Stack.Screen name="EndowmentSummary" component={EndowmentSummary} />
        <Stack.Screen name="DPSSummary" component={DPSSummary} />
        <Stack.Screen name="LifeCareSummary" component={LifeCareSummary} />
        <Stack.Screen name="EPPSummary" component={EPPSummary} />
        <Stack.Screen
          name="NotificationCenter"
          component={NotificationCenter}
        />
        <Stack.Screen
          name="NotificationDetails"
          component={NotificationDetails}
        />
        <Stack.Screen
          name="BinahCamera"
          component={BinahCamera}
          options={{
            gestureEnabled: false,
          }}
        />
        <Stack.Screen name="BinahStepOne" component={BinahStepOne} />
        <Stack.Screen name="BinahStepTwo" component={BinahStepTwo} />
        <Stack.Screen name="BinahStepThree" component={BinahStepThree} />
        <Stack.Screen name="ScanResult" component={ScanResult} />
        <Stack.Screen name="BinahSuccess" component={BinahSuccess} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="ChangePassword" component={ChangePassword} />
        <Stack.Screen name="EnterNewPassword" component={EnterNewPassword} />
        <Stack.Screen
          options={{
            gestureEnabled: false,
          }}
          name="ChangePasswordSuccess"
          component={ChangePasswordSuccess}
        />
        <Stack.Screen name="TermsAndPrivacy" component={TermsAndPrivacy} />
      </Stack.Group>
      <Stack.Group>
        <Stack.Screen
          name="MyPolicyList"
          component={MyPolicyList}
          options={{
            gestureDirection: "horizontal",
          }}
        />
        <Stack.Screen
          name="PolicyDetails"
          component={PolicyDetails}
          options={{
            gestureDirection: "horizontal",
          }}
        />
        <Stack.Screen
          name="PaymentHistory"
          component={PaymentHistory}
          options={{
            gestureDirection: "horizontal",
          }}
        />
        <Stack.Screen name="ContactAnAgent" component={ContactAnAgent} />
        <Stack.Screen
          name="PremiumPaymentList"
          component={PremiumPaymentList}
        />
      </Stack.Group>

      {/* 360Health */}
      <Stack.Group>
        {isFirstTime360Health && (
          <Stack.Screen
            name="Health360Onboarding"
            component={Health360Onboarding}
            options={{ gestureEnabled: false }}
          />
        )}
        <Stack.Screen name="Health360Details" component={Health360Details} />
        <Stack.Screen
          name="AmbulanceServices"
          component={AmbulanceStack}
          options={{ title: "360 Dashboard", headerShown: false }}
        />
        <Stack.Screen name="HomeTestingStack" component={HomeTestingStack} />
        <Stack.Screen name="TeleDoctorStack" component={TeleDoctorStack} />
        <Stack.Screen name="PhysicalDoctor" component={PhysicalDoctorStack} />
        <Stack.Screen
          name="InternationalDoctorAccess"
          component={InternationalDoctorAccessStack}
        />
        <Stack.Screen name="VirtualDoctor" component={VirtualDoctorStack} />
        <Stack.Screen
          name="HomeMedicineDelivery"
          component={HomeMedicineDeliveryStack}
        />
        <Stack.Screen name="BinahLanding" component={BinahLanding} />
        <Stack.Screen
          name="HealthyPushReminder"
          component={HealthyPushReminderStack}
        />
      </Stack.Group>

      <Stack.Group>
        <Stack.Screen name="SupportFAQ" component={SupportFAQ} />
        <Stack.Screen name="FAQPage" component={FAQPage} />
        <Stack.Screen name="WriteToUs" component={WriteToUs} />
        <Stack.Screen name="WriteToUsSuccess" component={WriteToUsSuccess} />
        <Stack.Screen name="OfficeAddress" component={OfficeAddress} />
      </Stack.Group>
      <Stack.Group>
        <Stack.Screen name="MyLifeCardEntry" component={MyLifeCardEntry} />
        <Stack.Screen name="MyLifeCard" component={MyLifeCard} />
      </Stack.Group>
      <Stack.Group>
        <Stack.Screen name="AboutMetLife" component={AboutMetLife} />
        <Stack.Screen
          name="AboutMetLifeDetails"
          component={AboutMetLifeDetails}
        />
      </Stack.Group>
      <Stack.Group>
        <Stack.Screen name="InsurancePlans" component={InsurancePlans} />
      </Stack.Group>
      <Stack.Group>
        <Stack.Screen
          name="ForgotPasswordSuccess"
          component={ForgotPasswordSuccess}
        />
      </Stack.Group>
    </Stack.Navigator>
  );
};

export default App;
