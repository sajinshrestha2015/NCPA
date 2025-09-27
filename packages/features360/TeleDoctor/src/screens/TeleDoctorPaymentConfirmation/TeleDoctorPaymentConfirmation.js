import { Text, View, Image, ImageBackground, BackHandler } from "react-native";
import React, { useEffect } from "react";
import { Button } from "@metlife-one/button";
import styles from "./TeleDoctorPaymentConfirmationStyles";
import * as assets from "@metlife-one/assets";
import { handPhone, AppBkgWave } from "./assets";
import { useAuth } from "@metlife-apac/react-hooks";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
import OptinatWebview from "@metlife-one/opinatwebview";
import { opinatConstants } from "@metlife-one/healthypushreminder/src/screens/HealthyPushReminderList/opinat";

const TeleDoctorPaymentConfirmation = ({ navigation, route }) => {
  const { title } = route.params;
  const [openOpinatModal, setOpenOpinatModal] = useState(false);
  const { profile } = useAuth();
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
      currentPage: "appointment pending/tele doc/np one",
      previousPage: title + " payment gateway/payment methods/tele doc/np one",
      profile: profile,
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
            Your appointment is pending for doctor’s confirmation.
          </Text>
          <Text style={styles.txt2}>
            We are securing the doctor’s availability. The doctor’s office will
            call to confirm your appointment within 2 business days.
          </Text>
        </View>
        <View style={styles.bottom}>
          <Button
            testID={"teleDoctorPaymentConfirmation-done-btn"}
            accessibilityLabel={"teleDoctorPaymentConfirmation-done-btn"}
            onPress={() => {
              const data = {
                eventType: "interactions", //views
                currentPage: "pending doctor confirmation/tele doc/np one",
                previousPage:
                  title + " payment gateway/payment methods/tele doc/np one",
                profile: profile,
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

export default TeleDoctorPaymentConfirmation;
