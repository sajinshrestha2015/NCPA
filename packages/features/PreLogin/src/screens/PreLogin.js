import {
  View,
  ScrollView,
  Platform,
  NativeModules,
  Linking,
  BackHandler,
} from "react-native";
import React, { useState, useEffect } from "react";
import { Registration } from "@metlife-one/registration";
import { Login } from "@metlife-one/login";
import { HeaderHome } from "@metlife-one/header";
import { useAuth, useTimeout } from "@metlife-apac/react-hooks";
import { InsuranceWidget } from "@metlife-one/insuranceplans";
import { ShortcutCarousel } from "@metlife-one/shortcutcarousel";
import { CustomModal } from "@metlife-one/custommodal";
import {
  shortcuts,
  policyHolderShortcuts,
  HelpfulResourceData,
  PremiumHolderShortcuts,
} from "../data/shortcuts";
import PushNotificationIOS from "@react-native-community/push-notification-ios";
import NotificationHub from "react-native-azurenotificationhub/index.ios";
import { DropedBelowN5Content } from "./BinahModalContent/DropedBelowN5Content";
import { DropedToN1Content } from "./BinahModalContent/DropedToN1Content";
import { LicenseExpiresSoonContent } from "./BinahModalContent/LicenseExpiresSoonContent";
import { LicenseExtendedContent } from "./BinahModalContent/LicenseExtendedContent";
import { HelpfulResourceContainer } from "@metlife-one/resourcecontainer";
import { Health360Widget } from "../components/Health360Widget";
import { registrationAnalytics } from "@metlife-one/adobeanalytics";
import AsyncStorage, {
  useAsyncStorage,
} from "@react-native-async-storage/async-storage";
import { useNotifications } from "@metlife-one/notification";
import moment from "moment";
import { xdmEdgeSendEvent } from "../../../../commons/helper";
import { useSelector } from "react-redux";
import {
  opinatConstants,
  opinatDecode,
} from "@metlife-one/healthypushreminder/src/screens/HealthyPushReminderList/opinat";
import OpinatWebview from "@metlife-one/opinatwebview";
export const PreLogin = ({ navigation, route }) => {
  const { navigateFrom } = route.params ?? {};
  const { profile, isLoggedIn } = useAuth();

  const [openOpinatModal, setOpenOpinatModal] = useState(false);
  const [scanResult, setScanResult] = useState({});
  const isAlreadyUser = useSelector((state) => state.dataVersion);
  const { data } = useNotifications(profile?.mobileNumber);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [displayContent, setDisplayContent] = useState("");
  const [abort, setAbort] = useState(false);
  const [url, setURL] = useState("");

  const displayName = profile?.policyHolder
    ? profile?.name?.split(" ")[1]
    : profile?.name?.split(" ")[0]?.replace(",", "");

  const connectionString =
    "Endpoint=sb://nth12821s1dv01.servicebus.windows.net/;SharedAccessKeyName=DefaultListenSharedAccessSignature;SharedAccessKey=ggkRog3cbvjPuQdUQbm6T98kpK1iZWRm4y/akYDPuoc="; // The Notification Hub connection string
  const hubName = "nth12821s1dv01";
  const tags = ["..."]; // The set of tags to subscribe to.  See notes after code sample
  const template = "..."; // Notification hub templates:
  const templateName = "..."; // The template's name

  const { getItem: getLoginIntroCard } = useAsyncStorage("@intro_slider");
  const { getItem: getPersonalizedExp } = useAsyncStorage(
    "@personalized_experience"
  );

  const handleOpenUrl = ({ url }) => {
    setURL(url);

    if (
      url?.includes("onebymetnp://bottomnavigator/home") ||
      url?.includes("utm_campaign=120208682129890009")
    ) {
      setTimeout(() => {
        setShowLoginModal(false);
      }, 1200);
      setTimeout(() => {
        setShowRegisterModal(true);
      }, 2000);
    }
    if (url?.includes("utm_campaign=120208682275550009")) {
      setTimeout(() => {
        setShowLoginModal(false);
      }, 1200);
      navigation.navigate("BinahLanding");
    }
  };
  useEffect(() => {
    const bh = BackHandler.addEventListener("hardwareBackPress", () => {
      return navigation.isFocused();
    });
    return () => {
      bh.remove();
    };
  }, []);
  useEffect(() => {
    xdmEdgeSendEvent({
      eventType: "views", //views
      currentPage: "home/registration/np one",
      previousPage: "splash/np one",
      profile: profile,
      type: "other", //<other/download/exit>
      errorMessage: undefined,
      experienceObj: false,
    });

    Linking.getInitialURL().then((url) => handleOpenUrl({ url }));
    const subscription = Linking.addEventListener("url", handleOpenUrl);

    if (Platform.OS === "ios") {
      // register for iOS push notification
      const type = "notification";

      PushNotificationIOS.addEventListener("register", (token) => {
        NotificationHub.register(token, { connectionString, hubName, tags })
          .then("reg notification")
          .catch("error notification reg");
      });
      PushNotificationIOS.requestPermissions().then((permissions) => {});
      PushNotificationIOS.addEventListener(type, onRemoteNotification);
      return () => {
        PushNotificationIOS.removeEventListener(type);
      };
    }
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    if (
      (url?.includes("onebymetnp://bottomnavigator/home") ||
        url?.includes("utm_campaign=120208682129890009")) &&
      profile
    ) {
      getProfileData(profile);
      setTimeout(() => {
        setShowLoginModal(false);
        setShowRegisterModal(false);
      }, 2000);
    }
  }, [profile]);

  const onRemoteNotification = (notification) => {
    const isClicked = notification.getData().userInteraction === 1;
    if (isClicked) {
      // Navigate user to another screen
    } else {
      // Do something else with push notification
    }
    // Use the appropriate result based on what you needed to do for this notification
    const result = PushNotificationIOS.FetchResult.NoData;
    notification.finish(result);
  };

  useTimeout(
    () => {
      if (navigateFrom == "PreLoginSplash") return;
      if (!isLoggedIn) {
        setShowLoginModal(true);
      }
    },
    abort ? null : 900
  );

  const isEmptyObject = (obj) => {
    if (
      typeof obj === "object" &&
      obj != null &&
      Object.keys(obj).length !== 0
    ) {
      return false;
    } else {
      return true;
    }
  };

  const hraClick = async () => {
    try {
      const prevProfileData = await AsyncStorage.getItem("@PrevProfile");
      const proValue = JSON.parse(prevProfileData);
      const value = await AsyncStorage.getItem("@BinahResult");
      const lastScanDate = await AsyncStorage.getItem("@LastScanDate");
      let popup = false;
      if (proValue) {
        if (proValue.userName === profile?.userName) {
          if (
            proValue?.userType === "N5" &&
            (profile?.userType === "N2" ||
              profile?.userType === "N3" ||
              profile?.userType === "N4")
          ) {
            setDisplayContent("DropedBelowN5");
            setShowModal(true);
            popup = true;
            AsyncStorage.setItem("@PrevProfile", JSON.stringify(profile));
          } else if (proValue.userType === "N5" && profile?.userType === "N1") {
            setDisplayContent("DropedToN1");
            setShowModal(true);
            popup = true;
            AsyncStorage.setItem("@PrevProfile", JSON.stringify(profile));
          }
          if (profile?.hraDetails?.licenseExpiryDate) {
            if (
              moment(proValue.hraDetails?.licenseExpiryDate) <
              moment(profile?.hraDetails?.licenseExpiryDate)
            ) {
              setDisplayContent("LicenseExtendedContent");
              setShowModal(true);
              popup = true;
            }
          }
        } else {
          if (!isEmptyObject(profile)) {
            AsyncStorage.setItem("@PrevProfile", JSON.stringify(profile));
          }
        }
      } else {
        if (!isEmptyObject(profile)) {
          AsyncStorage.setItem("@PrevProfile", JSON.stringify(profile));
        }
      }
      if (!popup) {
        if (profile?.hraDetails?.licenseStatus == "A") {
          if (value) {
            opinatDecode({
              campaignName: opinatConstants.health_risk_assement,
              subscriberId: profile?.vasHealthSubscriberId,
              success: (response) => {
                console.log(response, "response");
                setScanResult({
                  value,
                  lastScanDate,
                });
                setOpenOpinatModal(true);
              },
              failure: () => {
                navigation.navigate("ScanResult", {
                  results: JSON.parse(value),
                  isScan: false,
                  lastScanDate: lastScanDate,
                });
              },
            });
          } else {
            opinatDecode({
              campaignName: opinatConstants.health_risk_assement,
              subscriberId: profile?.vasHealthSubscriberId,
              success: (response) => {
                console.log(response, "response");
                setOpenOpinatModal(true);
              },
              failure: () => {
                navigation.navigate("BinahStepOne");
              },
            });
            navigation.navigate("BinahStepOne");
          }
        } else {
          navigation.navigate("BinahLanding");
        }
        if (!isEmptyObject(profile)) {
          AsyncStorage.setItem("@PrevProfile", JSON.stringify(profile));
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getProfileData = () => {
    //__DEV__ && console.log("expiry date logic");
    if (
      moment(profile?.hraDetails?.licenseExpiryDate, "YYYY-MM-DD").diff(
        moment(),
        "days"
      ) < 8
    ) {
      setDisplayContent("LicenseExpiresSoonContent");
      setShowModal(true);
    }
  };

  const TypeOfUsersIcon = (profilePackage = "N0") => {
    switch (profilePackage) {
      case "N0":
        return shortcuts;
      case "N1":
        return shortcuts;
      case "N2":
        return policyHolderShortcuts;
      case "N2Old":
        return PremiumHolderShortcuts;
      case "N3":
        return PremiumHolderShortcuts;
      case "N4":
        return PremiumHolderShortcuts;
      case "N5":
        return PremiumHolderShortcuts;
      default:
        return shortcuts;
    }
  };

  let prof = "N0";
  if (profile) {
    if (
      profile?.userType == "N2" &&
      profile?.healthSubscriptionLevel.toLowerCase() == "standard"
    ) {
      prof = "N2Old";
    } else {
      prof = profile?.userType;
    }
  }

  const loginSuccessHandler = async () => {
    // setShowLoginModal(false);
    const value = await AsyncStorage.getItem("@intro_slider");
    if (!value) {
      return navigation.navigate("TakeTourLoggedIn");
    }
  };

  return (
    <>
      <HeaderHome
        isLoggedIn={isLoggedIn}
        userName={profile?.name ? displayName : profile?.userName}
        onPressLogin={() => {
          if (isAlreadyUser?.registededUser) {
            setShowLoginModal(true);
            return;
          }

          setShowRegisterModal(true);
          // registrationAnalytics("homepageAction", profile);
          xdmEdgeSendEvent({
            eventType: "interactions", //views
            cta: "Register",
            currentPage: "home/registration/np one",
            previousPage: "splash/np one",
            profile: profile,
            type: "other", //<other/download/exit>
            errorMessage: undefined,
            experienceObj: false,
          });
        }}
        onPressProfile={() => navigation.navigate("Profile")}
        onPressNotification={() => navigation.navigate("NotificationCenter")}
        isNotificationUnread={
          data?.policyNotifications?.filter((x) => x.read === false).length > 0
            ? true
            : false
        }
      />
      <View style={{ flex: 1 }}>
        <ScrollView>
          <ShortcutCarousel
            style={{ marginTop: 25, marginBottom: 30 }}
            navigation={navigation}
            data={TypeOfUsersIcon(prof)}
            showIndicator={true}
          />
          <Health360Widget
            clickHandler={() => navigation.navigate("360Health")}
            navigation={navigation}
            profilePackage={prof}
            hraClick={hraClick}
          />
          <InsuranceWidget
            clickHandler={() => navigation.navigate("InsurancePlans")}
          />
          <View style={{ marginBottom: 30, marginTop: 20 }}>
            <HelpfulResourceContainer
              navigation={navigation}
              resourceTitle="Helpful Resource"
              resourceCTA={null}
              data={HelpfulResourceData}
            ></HelpfulResourceContainer>
          </View>
        </ScrollView>
      </View>
      <Login
        onPressRegisterNow={() => {
          setShowLoginModal(false);
          setTimeout(() => {
            setShowRegisterModal(true);
          }, 500);
        }}
        isVisible={showLoginModal}
        onPressClose={() => setShowLoginModal(false)}
        onPressBackdrop={() => setShowLoginModal(false)}
        onChildClose={() => setShowLoginModal(false)}
        onLoginSuccessful={loginSuccessHandler}
      />
      <Registration
        isVisible={showRegisterModal}
        onPressClose={() => setShowRegisterModal(false)}
        onPressBackdrop={() => setShowRegisterModal(false)}
        onChildClose={() => setShowRegisterModal(false)}
        onPressLogin={() => {
          setShowRegisterModal(false);
          setTimeout(() => {
            setShowLoginModal(true);
          }, 500);
        }}
        onPressRegister={() => {
          setShowRegisterModal(false);
          setTimeout(() => {
            setShowRegisterModal(true);
          }, 500);
        }}
      />

      <CustomModal
        showModal={showModal}
        clickHandler={setShowModal}
        modalTitle={""}
        type="lockedScreen"
      >
        {displayContent == "DropedBelowN5" && (
          <DropedBelowN5Content onCallAgentClick={() => setShowModal(false)} />
        )}
        {displayContent == "DropedToN1" && <DropedToN1Content />}
        {displayContent == "LicenseExpiresSoonContent" && (
          <LicenseExpiresSoonContent
            expiryDay={
              moment(profile?.hraDetails?.licenseExpiryDate, "YYYY-MM-DD").diff(
                moment(),
                "days"
              ) + 1
            }
            setShowModal={setShowModal}
          />
        )}
        {displayContent == "LicenseExtendedContent" && (
          <LicenseExtendedContent
            onClickAcknowledge={() => setShowModal(false)}
            expiryDate={profile?.hraDetails?.licenseExpiryDate}
          />
        )}
      </CustomModal>
      <OpinatWebview
        onPressClose={() => {
          setOpenOpinatModal(false);
          navigation.navigate("ScanResult", {
            results: JSON.parse(scanResult.value),
            isScan: false,
            lastScanDate: scanResult.lastScanDate,
          });
        }}
        visible={openOpinatModal}
        internal_code={profile?.vasHealthSubscriberId}
      />
    </>
  );
};
