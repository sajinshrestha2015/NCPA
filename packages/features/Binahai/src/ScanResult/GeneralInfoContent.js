import React from "react";
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import styles from "./ScanResult.style";
import { PopupTandC } from "@metlife-one/termsandcondition";

export const GeneralInfoContent = () => {
  return (
    <ScrollView style={[styles.generalInfoContainer]}>
      <View style={[styles.accordianBodyContainer]}>
        <Text style={[styles.modalSubtitleText]}>
          What is Health Risk Assessment?
        </Text>
        <Text style={[styles.modalDescText]}>
          Health Risk Assessment is an easy-to-use vital sign monitoring tool
          that allows anyone to measure crucial vital signs, simply by looking
          at the front-facing camera.
        </Text>
        <Text style={[styles.modalSubtitleText]}>
          Can the measurements be use as medical reference?
        </Text>
        <Text style={[styles.modalDescText]}>
          The measurements performed by this feature are intended for
          information purposes only, and are aimed at promoting general
          wellness. In order to undergo any treatment or diagnosis, you should
          primarily consult with a medical professional.
        </Text>
        <Text style={[styles.modalBoldText]}>Score Range</Text>
        <View style={[styles.flexRow]}>
          <LinearGradient
            colors={["#00ACA0", "#00ACA0"]}
            style={styles.infoGradient}
          ></LinearGradient>
          <Text style={[styles.scoreRangeBoldText]}>Normal</Text>
        </View>
        <View style={[styles.flexRow]}>
          <LinearGradient
            colors={["#FFC600", "#FFC600"]}
            style={styles.infoGradient}
          ></LinearGradient>
          <Text style={[styles.scoreRangeBoldText]}>Attention</Text>
        </View>
        <View style={[styles.flexRow]}>
          <LinearGradient
            colors={["#DB0A5B", "#DB0A5B"]}
            style={styles.infoGradient}
          ></LinearGradient>
          <Text style={[styles.scoreRangeBoldText]}>Warning</Text>
        </View>
        <View style={{ marginBottom: 15, marginTop: 15 }}>
          <PopupTandC type="tnc" />
        </View>
        <PopupTandC type="privacy" />
      </View>
    </ScrollView>
  );
};
