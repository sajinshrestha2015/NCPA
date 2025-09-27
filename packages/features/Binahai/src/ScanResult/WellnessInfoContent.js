import React from "react";
import {
  View,
  Text,
  ScrollView,
  Platform,
  TouchableOpacity,
} from "react-native";
import { Accordian } from "@metlife-one/accordian";
import LinearGradient from "react-native-linear-gradient";
import styles from "./ScanResult.style";

export const WellnessnfoContent = () => {
  return (
    <ScrollView style={[styles.generalInfoContainer]}>
      <Accordian title="What is wellness score?" show={false}>
        <View style={[styles.accordianBodyContainer]}>
          <Text style={[styles.modalDescText]}>
            A scoring system powered by Binah’s technology to predict a person’s
            health risk. {"\n\n"}It measures the overall wellness of a person by
            assessing their physical and psychological health. The score range
            allows its users to monitor their health from time to time.
          </Text>
          <Text style={[styles.modalBoldText]}>
            Wellness Score Range (points)
          </Text>
          <View style={[styles.flexRow]}>
            <View>
              <LinearGradient
                colors={["#DB0A5B", "#DB0A5B"]}
                style={styles.heartRateGradient1}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>Low</Text>
              <Text style={[styles.pointText]}>{"1 - 3"}</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#FFC600", "#FFC600"]}
                style={styles.heartRateGradient2}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>Medium</Text>
              <Text style={[styles.pointText]}>{"4 - 7"}</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#00AFA0", "#00AFA0"]}
                style={styles.heartRateGradient3}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>High</Text>
              <Text style={[styles.pointText]}>{"8 - 10"}</Text>
            </View>
          </View>
        </View>
      </Accordian>
      <Accordian title="How is it calculated?" show={false}>
        <View style={[styles.accordianBodyContainer]}>
          <Text style={[styles.modalDescText]}>
            Your Wellness Score is calculated using your vitals results from any
            single measurement. The values of each one of the vital sign
            measurements affect your Wellness Score prediction. {"\n\n"}
            Generally, a lower Heart Rate at rest implies more efficient heart
            function and better cardiovascular fitness. Therefore, a higher
            Heart Rate reduces your Wellness Score - even when the heart rate is
            within the normal range. For example, heart rates that are higher
            than 65 reduce the wellness score to a medium score, and values that
            are higher than 84 reduce the wellness score to a low score.{" "}
            {"\n\n"}HRV measures the variation in time between heartbeats. The
            Stress Level that is calculated from this variance also affects your
            Wellness Score. Thus, Very High and high stress levels are
            correlated with a low score, while Mild and Normal stress levels are
            correlated with a medium score.
            {Platform.OS === "android" &&
              `\n\nYour Oxygen Saturation level measures the amount of oxygen in the blood delivered from the lungs to the rest of the body.A higher level implies a more efficient function, thus, a lower Oxygen Saturation level reduces the Wellness Score. \n\nIn addition, High Blood Pressure readings at rest may pose a higher risk of health problems and therefore may reduce the Wellness Score.`}
          </Text>
        </View>
      </Accordian>
    </ScrollView>
  );
};
