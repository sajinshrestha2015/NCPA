import React from "react";
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import { Accordian } from "@metlife-one/accordian";
import LinearGradient from "react-native-linear-gradient";
import styles from "./ScanResult.style";

export const PRQInfoContent = () => {
  return (
    <ScrollView style={[styles.generalInfoContainer]}>
      <Accordian title="What is PRQ?" show={false}>
        <View style={[styles.accordianBodyContainer]}>
          <Text style={[styles.modalDescText]}>
            An indicator of a person’s heart and lung activity status. {"\n\n"}
            For a healthy adult, the normal quotient range is 4 to 5. A healthy
            PRQ reflects efficient heart and lung interactions.
          </Text>
          <Text style={[styles.modalBoldText]}>PRQ Range</Text>
          <View style={[styles.flexRow]}>
            <View>
              <LinearGradient
                colors={["#DB0A5B", "#DB0A5B"]}
                style={styles.heartRateGradient1}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>Low</Text>
              <Text style={[styles.pointText]}>{"< 4"}</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#00AFA0", "#00AFA0"]}
                style={styles.heartRateGradient2}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>Normal</Text>
              <Text style={[styles.pointText]}>{"4 - 5"}</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#DB0A5B", "#DB0A5B"]}
                style={styles.heartRateGradient3}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>High</Text>
              <Text style={[styles.pointText]}>{"5 >"}</Text>
            </View>
          </View>
        </View>
      </Accordian>
      <Accordian title="Factors that affect PRQ." show={false}>
        <View style={[styles.accordianBodyContainer]}>
          <Text style={[styles.modalDescText]}>
            The PRQ is calculated by dividing the Heart Rate by the Breathing
            Rate. It provides additional knowledge that cannot be obtained when
            analyzing the Heart Rate and theBreathing Rate separately. {"\n\n"}
            The Pulse-Respiration Quotient (PRQ) reflects emergent properties of
            the complex interplay between cardiac and respiratory activities.
            The pulse-respiration quotient metric measures to what extent this
            interplay is functioning normally. A low or high score would
            indicate that your HR and/or BR are working disproportionately,
            which may indicate that both the heart and the lungs are working
            inefficiently. Moreover, a person’s pathophysiological state (the
            functional changes associated with or resulting from disease or
            injury) is indicated by abnormal PRQ readings. {"\n\n"}These results
            should be used as a guide only. Seek a doctor’s advice in order to
            obtain a valid diagnosis.
          </Text>
        </View>
      </Accordian>
    </ScrollView>
  );
};
