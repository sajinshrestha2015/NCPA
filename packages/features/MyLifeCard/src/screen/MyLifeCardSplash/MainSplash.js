import React, { useState } from "react";
import { Text, View, Image } from "react-native";
import { HeaderInnerPageGradient } from "@metlife-one/header";
import { MetLifeButton } from "@metlife-one/button";
import { lifecardSplash } from "../../../assets/images";
import { styles } from "./MainSplash.styles";
import { leadGenAnalytics } from "@metlife-one/adobeanalytics";
import { useAuth } from "@metlife-apac/react-hooks";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
export const MainSplash = ({ navigation }) => {
  const profile = useAuth();
  // useState(() => {
  // leadGenAnalytics("mylifecardappointmentintro", profile);
  // }, []);
  return (
    <>
      <HeaderInnerPageGradient
        title="My Life Card"
        showCloseButton={false}
        onPressBack={() => navigation.goBack()}
      />
      <View style={styles.container}>
        <Image style={styles.image} source={lifecardSplash} />
        <View style={styles.bottomContainer}>
          <View style={styles.contentContainer}>
            <View>
              <Text style={styles.textTitle}>My Life Card Privilege</Text>
              <Text style={styles.textSubtitle}>
                Our MetLife Digital Life Card offers exclusive discounts at a
                wide range of hospitals, clinics and diagnostic centres.
              </Text>
            </View>
            <MetLifeButton
              isFullWidth
              variant="primary-reverse"
              text="Enjoy Benefits"
              onPress={() => {
                // leadGenAnalytics(
                //   "mylifecardappointmentenjoybenefitsintro",
                //   profile
                // );
                xdmEdgeSendEvent({
                  eventType: "interactions", //views
                  cta: "Enjoy Benefits",
                  type: "other",
                  currentPage: "appointment intro/my life card/np one",
                  previousPage: "home/np one",
                  profile: profile,
                });
                navigation.navigate("MyLifeCard");
              }}
            />
          </View>
        </View>
      </View>
    </>
  );
};
