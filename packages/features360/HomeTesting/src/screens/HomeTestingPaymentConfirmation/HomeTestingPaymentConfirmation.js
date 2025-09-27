import { Text, View, Image, ImageBackground, BackHandler } from "react-native";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Button } from "@metlife-one/button";
import styles from "./HomeTestingPaymentConfirmationStyles";
import * as assets from "@metlife-one/assets";
import { handPhone, AppBkgWave } from "./assets";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
import { useAuth } from "@metlife-apac/react-hooks";
import {
  opinatConstants,
  opinatDecode,
} from "@metlife-one/healthypushreminder/src/screens/HealthyPushReminderList/opinat";
import OpinatWebview from "@metlife-one/opinatwebview";

const HomeTestingPaymentConfirmation = ({ navigation, route }) => {
  const { profile, isLoggedIn } = useAuth();
  const { title } = route.params;
  const [openOpinatModal, setOpenOpinatModal] = useState(false);
  const actions = useDispatch();
  useEffect(
    () =>
      navigation.addListener("beforeRemove", (e) => {
        // Prevent default behavior of leaving the screen
        e.preventDefault();
        navigation.navigate("360Health");
      }),
    [navigation]
  );
  useEffect(() => {
    // __DEV__ && console.log("totalJouneyTime", totalJouneyTime);
    const data = {
      eventType: "views", //views
      currentPage: "callback confirmation/home medical test/np one",
      previousPage:
        title + " payment gateway/payment methods/home medical test/np one",
      profile: profile,
      // formName: "Home Testing Form",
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
    };
    xdmEdgeSendEvent(data);
  }, []);
  useEffect(() => {
    const backAction = () => {
      navigation.navigate("360Health");
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  return (
    <View style={styles.main}>
      <ImageBackground
        source={AppBkgWave}
        style={{ flex: 1, backgroundColor: assets.activePrimaryDarkColor }}
      >
        <View style={styles.padding}>
          <Image style={styles.styleImg} source={handPhone} />
          <Text style={styles.txt1}>
            We will call you within 2 business days.
          </Text>
          <Text style={styles.txt2}>
            Thank you for your trust in us. We look forward to speaking with you
            soon!
          </Text>
        </View>
        <View style={styles.bottom}>
          <Button
            testID={"homeTestingPaymentConfirmation-done-btn"}
            accessibilityLabel={"homeTestingPaymentConfirmation-done-btn"}
            onPress={() => {
              if (!isLoggedIn) {
                actions({ type: "NUDGE_FLAG_ENABLED", payload: {} });
              }
              if (isLoggedIn) {
                opinatDecode({
                  campaignName: opinatConstants.home_medical_test_campain,
                  subscriberId: profile?.vasHealthSubscriberId,
                  success: (response) => {
                    console.log(response, "response");
                    setOpenOpinatModal(true);
                  },
                  failure: () => {
                    navigation.navigate("360Health");
                  },
                });
                return;
              }
              const data = {
                eventType: "interactions", //views
                currentPage: "callback confirmation/home medical test/np one",
                previousPage:
                  title +
                  " payment gateway/payment methods/home medical test/np one",
                profile: profile,
                // formName: "Home Testing Form",
                cta: "Done",
                type: "other",
              };
              xdmEdgeSendEvent(data);
              navigation.navigate("360Health");
            }}
            text="Done"
            primary={false}
            style={{ borderWidth: 0 }}
          />
        </View>
      </ImageBackground>
      <OpinatWebview
        onPressClose={() => {
          setOpenOpinatModal(false);
          const data = {
            eventType: "interactions", //views
            currentPage: "callback confirmation/home medical test/np one",
            previousPage:
              title +
              " payment gateway/payment methods/home medical test/np one",
            profile: profile,
            // formName: "Home Testing Form",
            cta: "Done",
            type: "other",
          };
          xdmEdgeSendEvent(data);
          navigation.navigate("360Health");
        }}
        visible={openOpinatModal}
        internal_code={profile?.vasHealthSubscriberId}
      />
    </View>
  );
};

export default HomeTestingPaymentConfirmation;
