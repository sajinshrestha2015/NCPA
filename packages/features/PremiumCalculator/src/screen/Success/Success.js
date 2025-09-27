import React, { useState, useEffect } from "react";
import { ImageBackground, View, ScrollView, Image, Text } from "react-native";
import { useTimeout } from "@metlife-apac/react-hooks";
import { MetLifeButton } from "@metlife-one/button";
import { RegisterModal } from "@metlife-one/registermodal";
import { useAuth } from "@metlife-apac/react-hooks";
import styles from "./Success.style";
import { xdmEdgeSendEvent } from "../../../../../commons/helper";
import { Registration } from "@metlife-one/registration";
import { Login } from "@metlife-one/login";
import {
  opinatConstants,
  opinatDecode,
} from "@metlife-one/healthypushreminder/src/screens/HealthyPushReminderList/opinat";
import OptinatWebview from "@metlife-one/opinatwebview";

const Success = ({ navigation, route }) => {
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const { profile, isLoggedIn } = useAuth();
  const [openOpinatModal, setOpenOpinatModal] = useState(false);
  const { from } = route?.params;
  const [_showRegisterModal, set_ShowRegisterModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  useEffect(() => {
    // leadGenAnalytics("contactFormComplete", profile, null, from);

    xdmEdgeSendEvent({
      eventType: "views", //views
      currentPage:
        from === "Binah"
          ? "success/contact form/health risk assessment"
          : "success/contact form/premium calc",
      previousPage:
        from === "Binah"
          ? "contact form/health risk assessment/np one"
          : "contact form/premium calc/np one",
      profile: profile,
      experienceObj: {
        _experience: {
          analytics: {
            event1to100: {
              event19: {
                value: 1,
              },
            },
          },
        },
      },
    });
  }, []);

  useTimeout(() => {
    if (profile?.userName) {
      setShowRegisterModal(false);
    } else {
      xdmEdgeSendEvent({
        eventType: "views", //views
        currentPage: "lead-gen/registration/np one",
        previousPage:
          from === "Binah"
            ? "success/contact form/health risk assessment"
            : "success/contact form/premium calc",
        profile: profile,
      });
      setShowRegisterModal(true);
    }
  }, 300);

  const loginSuccessHandler = () => {
    navigation.navigate("BottomNavigator", {
      screen: "Home",
    });
  };
  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={[styles.container]}>
        <ImageBackground
          source={require("../../../assets/image/successbg.png")}
          resizeMode="stretch"
          style={[styles.bgimage]}
        >
          <Image
            source={require("../../../assets/icon/success.png")}
            style={[styles.image]}
          />
          <View style={[styles.textContainer]}>
            <Text style={[styles.titleText]}>
              We will call you within 2 business days.
            </Text>
            <Text style={[styles.descText]}>
              Thank you for your trust in us. We look forward to speaking with
              you soon!
            </Text>
          </View>
          <View style={[styles.buttonContainer]}>
            <MetLifeButton
              isFullWidth
              variant="primary-reverse"
              testId="subumitBtn"
              accessibilityLabel="subumitBtn"
              text="Done"
              onPress={() => {
                if (from != "Binah" && isLoggedIn) {
                  opinatDecode({
                    campaignName: opinatConstants.visit_doctor_campain,
                    subscriberId: profile?.vasHealthSubscriberId,
                    success: (response) => {
                      console.log(response, "response");
                      setOpenOpinatModal(true);
                    },
                    failure: () => {
                      navigation.navigate("Home");
                    },
                  });
                  return;
                }
                navigation.navigate(from === "Binah" ? "BinahLanding" : "Home");
              }}
            />
          </View>
        </ImageBackground>
        <RegisterModal
          isOpen={showRegisterModal}
          onPressClose={() => setShowRegisterModal(false)}
          onPressPrimaryButton={() => {
            setShowRegisterModal(false);

            setTimeout(() => {
              set_ShowRegisterModal(true);
            }, 500);

            xdmEdgeSendEvent({
              eventType: "interactions", //views
              cta: "Register Now",
              type: "other",
              currentPage: "lead-gen/registration/np one",
              previousPage:
                from === "Binah"
                  ? "success/contact form/health risk assessment"
                  : "success/contact form/premium calc",
              profile: profile,
            });
          }}
        />
      </ScrollView>
      <Registration
        isVisible={_showRegisterModal}
        onPressClose={() => set_ShowRegisterModal(false)}
        onPressBackdrop={() => set_ShowRegisterModal(false)}
        onChildClose={() => set_ShowRegisterModal(false)}
        onPressLogin={() => {
          set_ShowRegisterModal(false);
          setTimeout(() => {
            setShowLoginModal(true);
          }, 500);
        }}
        onPressRegister={() => {
          set_ShowRegisterModal(false);
          setTimeout(() => {
            set_ShowRegisterModal(true);
          }, 500);
        }}
      />
      <Login
        onPressRegisterNow={() => {
          setShowLoginModal(false);
          setTimeout(() => {
            set_ShowRegisterModal(true);
          }, 500);
        }}
        isVisible={showLoginModal}
        onPressClose={() => setShowLoginModal(false)}
        onPressBackdrop={() => setShowLoginModal(false)}
        onChildClose={() => setShowLoginModal(false)}
        onLoginSuccessful={loginSuccessHandler}
      />
      <OptinatWebview
        onPressClose={() => {
          setOpenOpinatModal(false);
          navigation.navigate("Home");
        }}
        visible={openOpinatModal}
        internal_code={profile?.vasHealthSubscriberId}
      />
    </View>
  );
};

export { Success };
