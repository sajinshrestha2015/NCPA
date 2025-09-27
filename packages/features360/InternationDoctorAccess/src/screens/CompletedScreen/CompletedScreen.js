import React, { useEffect } from "react";
import { Text, View, Image, ImageBackground, BackHandler } from "react-native";

import { Button } from "@metlife-one/button";
import * as assets from "@metlife-one/assets";

import { AppBkgWave, handPhone } from "./assets";
import styles from "./CompletedScreenStyles";
import OptinatWebview from "@metlife-one/opinatwebview";
import { useAuth } from "@metlife-apac/react-hooks";
import {
  opinatConstants,
  opinatDecode,
} from "@metlife-one/healthypushreminder/src/screens/HealthyPushReminderList/opinat";
import { useState } from "react";
const CompletedScreen = ({ navigation }) => {
  const [openOpinatModal, setOpenOpinatModal] = useState(false);
  useEffect(
    () =>
      navigation.addListener("beforeRemove", (e) => {
        e.preventDefault();
        navigation.navigate("360Health");
      }),
    [navigation]
  );
  const { profile, isLoggedIn } = useAuth();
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
            Your appointment is pending for doctor’s confirmation.
          </Text>

          <Text style={styles.txt2}>
            We are securing the doctor’s availability. The doctor’s office will
            call to confirm your appointment within 2 business days.
          </Text>
        </View>

        <View style={styles.bottom}>
          <Button
            testID={"internationalDoctoraAccess-done-btn"}
            accessibilityLabel={"internationalDoctoraAccess-done-btn"}
            onPress={() => {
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

export default CompletedScreen;
