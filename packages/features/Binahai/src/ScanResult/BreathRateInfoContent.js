import React from "react";
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import { Accordian } from "@metlife-one/accordian";
import LinearGradient from "react-native-linear-gradient";
import styles from "./ScanResult.style";

export const BreathRateInfoContent = () => {
  return (
    <ScrollView style={[styles.generalInfoContainer]}>
      <Accordian title="What is breathing rate?" show={false}>
        <View style={[styles.accordianBodyContainer]}>
          <Text style={[styles.modalDescText]}>
            The number of breaths a person takes per minute. {"\n\n"}For a
            healthy adult, the normal resting breathing rate is 12 to 20.
            Generally, women have higher breathing rates than men. A healthy
            breathing rate reflects a good balance of oxygen and carbon dioxide
            in the body.
          </Text>
          <Text style={[styles.modalBoldText]}>
            Breathing Rate Range (brpm)
          </Text>
          <View style={[styles.flexRow]}>
            <View>
              <LinearGradient
                colors={["#DB0A5B", "#DB0A5B"]}
                style={styles.heartRateGradient1}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>Low</Text>
              <Text style={[styles.pointText]}>{"< 12"}</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#00AFA0", "#00AFA0"]}
                style={styles.heartRateGradient2}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>Normal</Text>
              <Text style={[styles.pointText]}>{"12 - 20"}</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#DB0A5B", "#DB0A5B"]}
                style={styles.heartRateGradient3}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>High</Text>
              <Text style={[styles.pointText]}>{"20 >"}</Text>
            </View>
          </View>
        </View>
      </Accordian>
      <Accordian title="Factors that affect breathing rate." show={false}>
        <View style={[styles.accordianBodyContainer]}>
          <Text style={[styles.modalDescText]}>
            Various factors affect the Breathing Rate, including injuries,
            exercise, fever, anxiety, emotions, mood, alcohol, medication,
            metabolic issues, and medical conditions. A high or low rate might
            be the result of an activity and therefore does not indicate that
            there is anything wrong. However, in other cases, such as various
            diseases, injuries, dehydration, or heart problems, a change in the
            Breathing Rate may occur that can be considered abnormal, thereby
            necessitating medical attention. {"\n\n"}Knowing your Breathing Rate
            can help your doctor provide you with medical advice. If your
            Breathing Rate changes or if you feel that your breathing is too
            fast or too slow, speak to a doctor about your symptoms.
          </Text>
        </View>
      </Accordian>
    </ScrollView>
  );
};
