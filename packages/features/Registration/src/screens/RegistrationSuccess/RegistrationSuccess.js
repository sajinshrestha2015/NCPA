import React, { useState, useEffect } from "react";
import { Image, ImageBackground, Text, View } from "react-native";
import { Login } from "@metlife-one/login";
import { MetLifeButton } from "@metlife-one/button";
import { appBg, success } from "../../../assets/images";
import { styles } from "./RegistrationSuccess.styles";
import { useAuth } from "@metlife-apac/react-hooks";
import { endTime, registrationAnalytics } from "@metlife-one/adobeanalytics";
import { xdmEdgeSendEvent } from "../../../../../commons/helper";
import { AppEventsLogger } from "react-native-fbsdk-next";

export const RegistrationSuccess = ({ navigation }) => {
  const [showLoginModal, setShowLoginModal] = useState(false);

  const { profile } = useAuth();

  useEffect(() => {
    // registrationAnalytics(
    //   "registrationComplete",
    //   profile,
    //   endTime().totalJouneyTime.toString()
    // );
    xdmEdgeSendEvent({
      eventType: "views", //views
      currentPage: "registration successful/registration/np one",
      previousPage: "create password/registration/np one",
      profile: profile,
      experienceObj: {
        _experience: {
          analytics: {
            event1to100: {
              event48: {
                value: 1,
              },
            },
          },
        },
      },
    });
    AppEventsLogger.logEvent(AppEventsLogger.AppEvents.CompletedRegistration, {
      [AppEventsLogger.AppEventParams.RegistrationMethod]: "phone",
    });
  }, []);

  return (
    <>
      <View style={{ flex: 1 }}>
        <ImageBackground style={styles.container} source={appBg}>
          <View style={styles.imageSection}>
            <View style={styles.imageContainer}>
              <Image style={styles.image} source={success} />
            </View>
          </View>
          <View style={styles.textSection}>
            <View style={styles.textContainer}>
              <View>
                <Text style={[styles.textDefault, styles.textTitle]}>
                  {`Your account has been successfully registered.`}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <MetLifeButton
                  testID="back2Home"
                  style={{ width: "48%" }}
                  variant="secondary-reverse"
                  text="Back To Home"
                  onPress={() => {
                    xdmEdgeSendEvent({
                      eventType: "interactions", //views
                      currentPage:
                        "registration successful/registration/np one",
                      previousPage: "create password/registration/np one",
                      profile: profile,
                      cta: "Back To Home",
                      type: "other", //<other/download/exit>
                    });
                    navigation.navigate("Home");
                  }}
                />
                <MetLifeButton
                  testID="loginBtn"
                  style={{ width: "48%" }}
                  variant="primary-reverse"
                  text="Login"
                  onPress={() => {
                    xdmEdgeSendEvent({
                      eventType: "interactions", //views
                      currentPage:
                        "registration successful/registration/np one",
                      previousPage: "create password/registration/np one",
                      profile: profile,
                      cta: "Login",
                      type: "other", //<other/download/exit>
                    });
                    setShowLoginModal(true);
                  }}
                />
              </View>
            </View>
          </View>
        </ImageBackground>
      </View>
      <Login
        isVisible={showLoginModal}
        onPressClose={() => setShowLoginModal(false)}
        onPressBackdrop={() => setShowLoginModal(false)}
        onChildClose={() => setShowLoginModal(false)}
        onLoginSuccessful={() => navigation.navigate("Home")}
      />
    </>
  );
};
