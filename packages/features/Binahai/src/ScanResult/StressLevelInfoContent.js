import React from "react";
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import { Accordian } from "@metlife-one/accordian";
import LinearGradient from "react-native-linear-gradient";
import styles from "./ScanResult.style";

export const StressLevelInfoContent = () => {
  return (
    <ScrollView style={[styles.generalInfoContainer]}>
      <Accordian title="What is Stress Level?" show={false}>
        <View style={[styles.accordianBodyContainer]}>
          <Text style={[styles.modalDescText]}>
            Reactive physical or psychological strain caused by external
            changes.
            {"\n\n"}A healthy stress level varies for each individual.
            Generally, low to mild stress levels reflect a stable mental state,
            which helps promote overall wellness.
          </Text>
          <Text style={[styles.modalBoldText]}>Stress Level</Text>
          <View style={[styles.flexRow]}>
            <View>
              <LinearGradient
                colors={["#00AFA0", "#00AFA0"]}
                style={styles.stressLevelGradient1}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>Low</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#A4CE4E", "#A4CE4E"]}
                style={styles.stressLevelGradient2}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>Normal</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#FFC600", "#FFC600"]}
                style={styles.stressLevelGradient3}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>Mild</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#FF7F00", "#FF7F00"]}
                style={styles.stressLevelGradient4}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>High</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#DB0A5B", "#DB0A5B"]}
                style={styles.stressLevelGradient5}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText, { width: 65 }]}>
                Very High
              </Text>
            </View>
          </View>
        </View>
      </Accordian>
      <Accordian title="Factors that affect Stress Level." show={false}>
        <View style={[styles.accordianBodyContainer]}>
          <Text style={[styles.modalDescText]}>
            The human body is designed to experience stress and react to it.
            When you deal with challenges and changes, your body produces
            physical and mental responses. Stress might be positive, keeping us
            alert, motivated, and ready to avoid danger. However, stress becomes
            a problem when stressors continue without relief or periods of
            relaxation. The application’s Stress Level measurement is based on
            Baevsky’s Stress Index which is approved for use in the US and in
            Europe. The index is calculated using Heart RateVariability (HRV)
            measurements. {"\n\n"}It’s important to note that Stress Levels are
            indicative only and need to be corroborated with other parameters by
            a doctor before making a valid diagnosis. Stress Levels are highly
            dynamic and should be monitored over longer periods to detect
            abnormal trends.
          </Text>
        </View>
      </Accordian>
    </ScrollView>
  );
};
