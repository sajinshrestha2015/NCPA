import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  TouchableOpacity,
  Linking,
} from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import { fontFamily } from "@metlife-one/assets";
//mport { COLORS } from "@metlife-one/colors/src";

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

export const AccountRegistration = ({
  onPressLogin,
  onPressRegister,
  details,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.headerText}>Account has been registered</Text>

        <Text style={styles.txt}>
          {details?.policyNumber ? "Policy" : "Mobile Number"}{" "}
          <Text style={styles.numberTxt}>{details.mobileNumber}</Text> has
          already been linked to a One by Metlife account.
        </Text>

        <View
          style={{
            backgroundColor: assets.neutralColor,
            paddingHorizontal: wp(3),
            paddingVertical: wp(4),
            marginTop: hp(3),
            borderRadius: wp(3),
          }}
        >
          <Text style={styles.boxTxt}>
            Having trouble logging in? Please contact {"\n"}
            <Text
              onPress={() => Linking.openURL("tel:+97715970166")}
              style={styles.txt1}
            >
              Customer Support
            </Text>
          </Text>
        </View>
      </View>

      <View style={styles.bottomView}>
        <MetLifeButton
          onPress={onPressLogin}
          style={{ width: "100%", alignSelf: "center" }}
          variant="primary"
          text="Log in now"
        />
        <MetLifeButton
          onPress={onPressRegister}
          style={{ width: "100%", alignSelf: "center", marginTop: hp(1) }}
          variant="secondary"
          text="Register a New Account"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width, height: height - 120, paddingHorizontal: 16 },
  textContainer: {
    //  flex: 0.5,
    marginTop: 100,
  },
  headerText: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 25,
    lineHeight: 28,
    letterSpacing: -0.25,
    color: assets.darkestgray,
    textAlign: "center",
  },

  txt: {
    fontFamily: fontFamily.NotoSans.Normal,
    fontSize: 19,
    marginTop: hp(6),
    lineHeight: 28,
    letterSpacing: -0.25,
    color: assets.darkestgray,
    textAlign: "center",
  },
  numberTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 19,
    textAlign: "center",
  },
  boxTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 16,
  },
  txt1: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 16,
    color: assets.activePrimaryDarkColor,
  },
  bottomView: { justifyContent: "flex-end", paddingBottom: hp(5), flex: 1 },
});
