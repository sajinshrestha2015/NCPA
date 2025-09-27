import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  TouchableOpacity,
} from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";
import { policyCustomer } from "../../../assets/images";
import { useAuth } from "@metlife-apac/react-hooks";

import { xdmEdgeSendEvent } from "../../../../../commons/helper";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";
import { RadioButtonInVertical } from "@metlife-one/radiobuttoninvertical";

const { width, height } = Dimensions.get("window");

export const DoYouOwnMetlifePolicy = ({
  onPressYes,
  onPressNo,
  isActiveView,
  onPressLogin,
}) => {
  const { profile } = useAuth();

  useEffect(() => {
    if (isActiveView === true) {
      xdmEdgeSendEvent({
        eventType: "views", //views
        currentPage: "home/registration/np one",
        previousPage: "splash/np one",
        profile: profile,
        type: "other", //<other/download/exit>
        errorMessage: undefined,
        experienceObj: false,
      });
    }
  }, [isActiveView]);

  const [isSelected, setIsSelected] = useState("No");

  const handleRadioButtonChange = (val) => {
    setIsSelected(val);
  };

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.text}>Do you have a MetLife{"\n"}policy?</Text>
        <Image style={styles.image} source={policyCustomer} />
      </View>

      <RadioButtonInVertical
        RadioInfo={["Yes", "No"]}
        isSelected={isSelected}
        updateSelectedValue={handleRadioButtonChange}
      />

      <MetLifeButton
        style={{ width: "100%", alignSelf: "center", marginTop: hp(10) }}
        variant="primary"
        text="Next"
        onPress={() => {
          if (isSelected === "Yes") {
            onPressYes();
            // registrationAnalytics("policyYesAction", profile);
            xdmEdgeSendEvent({
              eventType: "interactions", //views
              currentPage: "policy check/registration/np one",
              previousPage: "home/dashboard/np one",
              cta: "Yes",
              profile: profile,
              type: "other", //<other/download/exit>
            });
          } else {
            onPressNo();
            // registrationAnalytics("policyNoAction", profile);
            xdmEdgeSendEvent({
              eventType: "interactions", //views
              currentPage: "policy check/registration/np one",
              previousPage: "home/dashboard/np one",
              cta: "No",
              profile: profile,
              type: "other", //<other/download/exit>
            });
          }
        }}
      />

      <View style={styles.bottomView}>
        <Text style={styles.bottomTxt}>Already have an account?</Text>
        <Text onPress={onPressLogin} style={styles.bottomLoginTxt}>
          Log In Now
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width,
    height: height - 120,
    paddingHorizontal: 16,
  },
  textContainer: {
    //  flex: 0.5,
    justifyContent: "space-between",
  },
  text: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 28,
    letterSpacing: -0.25,
    color: COLORS.darkestgray,
    textAlign: "center",
    marginTop: 100,
  },
  image: {
    width: 106,
    height: 128,
    resizeMode: "contain",
    alignSelf: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 35,
  },
  bottomView: { justifyContent: "flex-end", paddingBottom: hp(5), flex: 1 },
  bottomTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.secondary,
    color: assets.textDarkColor,
    textAlign: "center",
  },
  bottomLoginTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.secondary,
    color: assets.activePrimaryDarkColor,
    textAlign: "center",
    marginTop: wp(1),
  },
});
