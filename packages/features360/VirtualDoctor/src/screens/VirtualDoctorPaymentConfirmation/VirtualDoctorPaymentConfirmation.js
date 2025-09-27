import { Text, View, Image, ImageBackground, BackHandler } from "react-native";
import React, { useEffect } from "react";
import { Button } from "@metlife-one/button";
import styles from "./VirtualDoctorPaymentConfirmationStyles";
import * as assets from "@metlife-one/assets";
import { handPhone, AppBkgWave } from "./assets";
import {
  opinatConstants,
  opinatDecode,
} from "@metlife-one/healthypushreminder/src/screens/HealthyPushReminderList/opinat";
import { useAuth } from "@metlife-apac/react-hooks";
import OptinatWebview from "@metlife-one/opinatwebview";
const VirtualDoctorPaymentConfirmation = ({ navigation }) => {
  const { profile, isLoggedIn } = useAuth();
  const [openOpinatModal, setOpenOpinatModal] = useState(false);
  useEffect(
    () =>
      navigation.addListener("beforeRemove", (e) => {
        // Prevent default behavior of leaving the screen
        e.preventDefault();
        navigateOpinat();
      }),
    [navigation]
  );

  useEffect(() => {
    const backAction = () => {
      navigateOpinat();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);
  const navigateOpinat = () => {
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
  };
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
            We are securing the doctor’s availability.The doctor’s office will
            call to confirm your appointment within 2 business days.
          </Text>
        </View>
        <View style={styles.bottom}>
          <Button
            testID={"virtualdoctorPaymentConfirmation-done-btn"}
            accessibilityLabel={"virtualdoctorPaymentConfirmation-done-btn"}
            onPress={() => {
              navigateOpinat();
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

export default VirtualDoctorPaymentConfirmation;
