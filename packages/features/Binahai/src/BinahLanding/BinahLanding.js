import React, { useRef, useEffect, useState } from "react";
import { View, Text, Image, Dimensions, Linking, Animated } from "react-native";
import styles from "./BinahLanding.style";
import { HeaderWithGradient } from "@metlife-one/headerwithgradient";
import { TextIconCardWithCTABorder } from "@metlife-one/cards";
import { MetLifeButton } from "@metlife-one/button";
import { InsuranceHRAWidget } from "@metlife-one/insuranceplans";
import { step1img, lockicon } from "../assets";
import { useForm, Controller } from "react-hook-form";
import Toast from "react-native-toast-message";
import { useAuth } from "@metlife-apac/react-hooks";
import { Registration } from "@metlife-one/registration";
import { Login } from "@metlife-one/login";
import axios from "axios";
import Config from "react-native-config";
import DeviceInfo from "react-native-device-info";
import { AnimatedHeader } from "@metlife-one/animatedheader";
import { useSelector } from "react-redux";
import { xdmEdgeSendEvent } from "../../../../commons/helper";
import { navigationRef } from "@metlife-one-nepal/app";

const API_ENDPOINT = Config.API_URL + "/health-risk-assessment/eligibility/";
const DEVICE_UNIQUE_ID = DeviceInfo.getUniqueId();

export const BinahLanding = ({ navigation }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    shouldFocusError: false,
  });

  const { profile, isLoggedIn } = useAuth();
  const isAlreadyUser = useSelector((state) => state.dataVersion);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const scrolling = useRef(new Animated.Value(0)).current;
  const store = useSelector((state) => {
    return { dataVersion: state.dataVersion };
  });
  const [url, setURL] = useState("");
  useEffect(() => {
    Linking.getInitialURL().then((url) => handleOpenUrl({ url }));
    // __DEV__ && console.log("binah landing", profile);
    xdmEdgeSendEvent({
      eventType: "views", //views
      currentPage: "welcome/health risk assessment/np one",
      previousPage: "home/np one",
      profile: profile,
    });
    if (
      profile?.userType === "N5" &&
      profile?.hraDetails?.licenseStatus != "A"
    ) {
      updateWaitingList();
    }

    const subscription = Linking.addEventListener("url", handleOpenUrl);
    return () => subscription.remove();
  }, []);
  useEffect(() => {
    if (profile) {
      if (
        ((url?.includes("onebymetnp://binahlanding") ||
          url?.includes("onebymetnp://bottomnavigator/home") ||
          url?.includes("utm_campaign=120208682275550009") ||
          url?.includes("utm_campaign=120208682129890009")) &&
          store?.dataVersion?.response?.data?.offer?.binah?.offerActive) ||
        profile?.hraDetails?.licenseStatus === "A"
      ) {
        setShowLoginModal(false);
        setTimeout(() => {
          /** Added timeout because of this exception/crash
           * 'NSInvalidArgumentException', reason: 'Application tried to present modally a view controller ‹RCTModalHostViewController:0x1125860> that is already being presented by ‹UIViewController:
           *
           */

          navigation.replace("BinahStepOne");
        }, 1000);
      }
    }
  }, [showLoginModal, profile]);

  const updateWaitingList = async () => {
    try {
      // __DEV__ && console.log(DEVICE_UNIQUE_ID._z);
      const res = await axios.get(
        API_ENDPOINT + profile?.userName + "/" + DEVICE_UNIQUE_ID._z
      );
      // __DEV__ && console.log(res);
      if (res.status !== 200) {
        throw new Error();
      }
    } catch (error) {
      // __DEV__ && console.log(error);
    }
  };
  const handleOpenUrl = ({ url }) => {
    setURL(url);
    if (
      url?.includes("onebymetnp://binahlanding") ||
      url?.includes("onebymetnp://bottomnavigator/home") ||
      url?.includes("utm_campaign=120208682275550009") ||
      url?.includes("utm_campaign=120208682129890009")
    ) {
      setShowLoginModal(false);
      setShowRegisterModal(false);
      setTimeout(() => {
        setShowLoginModal(true);
      }, 2000);
    }
    // else if (url == "onebymetnp://bottomnavigator/home") {
    //   navigation.navigate("BottomNavigator", {
    //     screen: "Home"
    //   });
    // }
  };
  return (
    <View style={{ flex: 1 }}>
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [
            {
              nativeEvent: {
                contentOffset: {
                  y: scrolling,
                },
              },
            },
          ],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        style={{ flex: 1 }}
      >
        <View style={styles.container}>
          <Image
            style={{ width: Dimensions.get("screen").width }}
            source={step1img}
          ></Image>
          <View>
            <Text style={styles.messageOneA}>
              Obtain your health{"\n"}information within a minute.
            </Text>
            <Text style={styles.messageOneB}>
              Scan your face for quick health{"\n"}analysis.
            </Text>
          </View>
          <View style={styles.availabilityContainer}>
            <View style={styles.availabilityWrapper}>
              <Image style={{ width: 18.5, height: 18.5 }} source={lockicon} />
              <Text style={styles.availabilityText}>
                {profile != undefined
                  ? profile.hraDetails?.licenseStatus != "A"
                    ? profile.userType === "N5"
                      ? "Available licenses are limited."
                      : "Available for policy owners with coverage greater than NRs 2,000,000."
                    : "Available licenses are limited."
                  : "Available for policy owners only."}
              </Text>
            </View>
          </View>
          <View style={styles.bodyContainer}>
            {(profile == undefined ||
              (profile?.hraDetails?.licenseStatus != "A" &&
                profile?.userType != "N5")) && (
              <View>
                <View style={styles.eligibleRow}>
                  <Text style={styles.eligibleText}>Who is Eligible?</Text>
                  <Text
                    style={styles.hyperlinkText}
                    onPress={() => navigation.navigate("InsurancePlans")}
                  >
                    See all
                  </Text>
                </View>
                <Text style={styles.eligibleDesc}>
                  {store?.dataVersion?.response?.data?.offer?.binah?.offerActive
                    ? store?.dataVersion?.response?.data?.offer?.binah
                        ?.offerMessage
                    : "All policy owners with coverage greater than NRs 2,000,000 are eligible for this feature."}
                </Text>
                <View>
                  <InsuranceHRAWidget
                    clickHandler={() => navigation.navigate("InsurancePlans")}
                    showTitle={false}
                  />
                </View>
              </View>
            )}
            {profile?.userType == "N5" &&
              profile?.hraDetails?.licenseStatus != "A" && (
                <View>
                  <View style={styles.eligibleRow}>
                    <Text style={styles.eligibleText}>
                      Why is this happening?
                    </Text>
                  </View>
                  <Text style={styles.eligibleDesc}>
                    Regretfully, our licenses are limited. {"\n\n"}We are
                    working on obtaining a Health Risk Assessment license for
                    you. Please bear with us, you will be notified and granted
                    access to this feature once the license becomes available.
                  </Text>
                </View>
              )}
          </View>
        </View>
        <View style={{ marginTop: 20, paddingHorizontal: 17 }}>
          <TextIconCardWithCTABorder
            cardTitle="Learn more how to unlock this feature."
            description="Let us guide you on getting started with this feature."
            footerText={
              isLoggedIn && profile?.userType !== "N1"
                ? "Call My Agent"
                : "Talk to Our Agent"
            }
            onCustomEntryCardPress={() => {
              xdmEdgeSendEvent({
                eventType: "interactions", //views
                cta:
                  isLoggedIn && profile?.userType !== "N1"
                    ? "Call My Agent"
                    : "Talk to Our Agent",
                type: "other",
                currentPage: "welcome/health risk assessment/np one",
                previousPage: "home/np one",
                profile: profile,
              });
              isLoggedIn && profile?.userType !== "N1"
                ? Linking.openURL("tel:+97715970166")
                : navigation.navigate("ContactDetails", { from: "Binah" });
            }}
            customContainerStyle={{
              width: Dimensions.get("screen").width / 1.1,
            }}
          />
        </View>

        {profile != undefined && (
          <View style={styles.N1ButtonContainer}>
            <MetLifeButton
              style={styles.buttonN1}
              variant="primary"
              text={
                profile?.userType == "N1"
                  ? "Talk to Our Agent"
                  : "Call My Agent"
              }
              onPress={() => {
                xdmEdgeSendEvent({
                  eventType: "interactions", //views
                  cta:
                    isLoggedIn && profile?.userType !== "N1"
                      ? "Call My Agent"
                      : "Talk to Our Agent",
                  type: "other",
                  currentPage: "welcome/health risk assessment/np one",
                  previousPage: "home/np one",
                  profile: profile,
                });
                profile?.userType == "N1"
                  ? navigation.navigate("ContactDetails", { from: "Binah" })
                  : Linking.openURL("tel:+97715970166");
              }}
            />
          </View>
        )}
      </Animated.ScrollView>
      {!isLoggedIn && (
        <View style={styles.N0ButtonContainer}>
          {/* <MetLifeButton
              style={styles.buttonN0}
              variant="secondary"
              text="Register"
              onPress={() => setShowRegisterModal(true)}
            /> */}
          <MetLifeButton
            style={[styles.buttonN0, { width: "90%" }]}
            variant="primary"
            text="Login / Register"
            onPress={() => {
              if (isAlreadyUser?.registededUser) {
                setShowLoginModal(true);
              } else {
                setShowRegisterModal(true);
              }
            }}
          />
        </View>
      )}

      <AnimatedHeader
        gradientHeaderTitle="Health Risk Assessment"
        scrolling={scrolling}
        styleTitleTxt={{ fontSize: 13 }}
        onBackPress={() => {
          if (navigation.canGoBack()) {
            navigation.goBack();
            return;
          }
          navigation.navigate("BottomNavigator", {
            screen: "Home",
          });
          return false;
        }}
      />
      <Login
        from="binahlanding"
        isVisible={showLoginModal}
        onPressClose={() => setShowLoginModal(false)}
        onPressBackdrop={() => setShowLoginModal(false)}
        onPressRegisterNow={() => {
          setShowLoginModal(false);
          setTimeout(() => {
            setShowRegisterModal(true);
          }, 500);
        }}
        onChildClose={() => setShowLoginModal(false)}
        onLoginSuccessful={() => setShowLoginModal(false)}
      />
      <Registration
        isVisible={showRegisterModal}
        onPressClose={() => setShowRegisterModal(false)}
        onPressBackdrop={() => setShowRegisterModal(false)}
        onChildClose={() => setShowRegisterModal(false)}
        onPressRegister={() => {
          setShowRegisterModal(false);
          setTimeout(() => {
            setShowRegisterModal(true);
          }, 500);
        }}
        onPressLogin={() => {
          setShowRegisterModal(false);
          setTimeout(() => {
            setShowLoginModal(true);
          }, 500);
        }}
      />
    </View>
  );
};
