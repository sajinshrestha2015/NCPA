import React, { useEffect } from "react";
import { Text, View, Image, ImageBackground, BackHandler } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import { Button } from "@metlife-one/button";
import styles from "./ConfirmationScreenStyles";

import * as assets from "@metlife-one/assets";
import { handPhone, AppBkgWave } from "./assets";
import { useAuth } from "@metlife-apac/react-hooks";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
import OptinatWebview from "@metlife-one/opinatwebview";
import {
  opinatConstants,
  opinatDecode,
} from "@metlife-one/healthypushreminder/src/screens/HealthyPushReminderList/opinat";
const ConfirmationScreen = ({ navigation, route }) => {
  const { isLoggedIn } = useAuth();
  const [openOpinatModal, setOpenOpinatModal] = useState(false);
  const { title } = route.params;

  const actions = useDispatch();

  useEffect(
    () =>
      navigation.addListener("beforeRemove", (e) => {
        e.preventDefault();

        if (!isLoggedIn) {
          actions({ type: "NUDGE_FLAG_ENABLED", payload: {} });
        }

        navigation.navigate("360Health");
      }),
    [navigation]
  );
  const { profile } = useAuth();
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "pending doctor confirmation/visit a doctor/np one",
      previousPage:
        title + " payment gateway/payment methods/visit a doctor/np one",
      profile: profile,
      // formName: "Vist a doctor form",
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
    const backAction = () => {
      if (!isLoggedIn) {
        actions({ type: "NUDGE_FLAG_ENABLED", payload: {} });
      }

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
            Your appointment is pending for doctor’s confirmation.
          </Text>

          <Text style={styles.txt2}>
            We are securing the doctor’s availability. The doctor’s office will
            call to confirm your appointment within 2 business days.
          </Text>
        </View>

        <View style={styles.bottom}>
          <Button
            testID={"homeTestingPaymentConfirmation-done-btn"}
            accessibilityLabel={"homeTestingPaymentConfirmation-done-btn"}
            onPress={() => {
              const data = {
                eventType: "interactions", //views
                currentPage:
                  "pending doctor confirmation/visit a doctor/np one",
                previousPage:
                  title +
                  " payment gateway/payment methods/visit a doctor/np one",
                profile: profile,
                // formName: "Vist a doctor form",
                cta: "Done",
                type: "other",
              };
              xdmEdgeSendEvent(data);
              const navigate = () => {
                navigation.navigate("360Health");
              };
              if (isLoggedIn) {
                opinatDecode({
                  campaignName: opinatConstants.visit_doctor_campain,
                  subscriberId: profile?.vasHealthSubscriberId,
                  success: (response) => {
                    console.log(response, "response");
                    setOpenOpinatModal(true);
                  },
                  failure: () => {
                    navigate();
                  },
                });

                return;
              }
              navigate();
            }}
            text="Done"
            bgColor={"white"}
            fgColor={assets.activePrimaryDarkColor}
          />
        </View>
      </ImageBackground>
      <OptinatWebview
        onPressClose={() => {
          setOpenOpinatModal(false);
          navigation.navigate("360Health");
        }}
        visible={openOpinatModal}
        internal_code={profile?.vasHealthSubscriberId}
      />
    </View>
  );
};

export default ConfirmationScreen;
