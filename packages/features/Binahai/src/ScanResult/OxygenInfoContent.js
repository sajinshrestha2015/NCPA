import React from "react";
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import { Accordian } from "@metlife-one/accordian";
import LinearGradient from "react-native-linear-gradient";
import styles from "./ScanResult.style";

export const OxygenInfoContent = () => {
  return (
    <ScrollView style={[styles.generalInfoContainer]}>
      <Accordian title="What is Oxygen Saturation?" show={false}>
        <View style={[styles.accordianBodyContainer]}>
          <Text style={[styles.modalDescText]}>
            The amount of oxygen circulating in a person’s blood. For a healthy
            adult, the normal saturation is 95% to 100%. {"\n\n"}A healthy
            saturation determines adequate oxygen delivery to ensure overall
            health.
          </Text>
          <Text style={[styles.modalBoldText]}>
            Oxygen Saturation Range (%)
          </Text>
          <View style={[styles.flexRow]}>
            <View>
              <LinearGradient
                colors={["#DB0A5B", "#DB0A5B"]}
                style={styles.heartRateGradient1}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>Attention</Text>
              <Text style={[styles.pointText]}>{"< 89"}</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#FFC600", "#FFC600"]}
                style={styles.heartRateGradient2}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>Low</Text>
              <Text style={[styles.pointText]}>{"90 - 94"}</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#00AFA0", "#00AFA0"]}
                style={styles.heartRateGradient3}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>Normal</Text>
              <Text style={[styles.pointText]}>{"95 - 100"}</Text>
            </View>
          </View>
        </View>
      </Accordian>
      <Accordian title="Factors that affect Oxygen Saturation." show={false}>
        <View style={[styles.accordianBodyContainer]}>
          <Text style={[styles.modalDescText]}>
            A low level of oxygen in the blood is called hypoxemia. Typically,
            an Oxygen Saturation level lower than 90% is considered hypoxemia,
            which can be caused by chronic pulmonary diseases (COPD, COVID-19,
            Asthma, Lung Fibrosis, pulmonary hypertension), heart failure, sleep
            apnea, anaemia, and high-altitude exposure (insufficient oxygen in
            the air) and medications that suppress breathing control. {"\n\n"}
            Common symptoms of hypoxemia include headache, rapid heart rate,
            coughing, shortness of breath, wheezing, confusion, and blueness of
            the skin and mucus membranes (cyanosis). Oxygen Saturation levels
            can also be used by athletes to understand whether a decrease in
            performance is a result of altitude changes or ability. {"\n\n"}If
            you feel that your oxygen Saturation is low, speak to a doctor about
            your symptoms.They will let you know what is normal for your
            specific condition.
          </Text>
        </View>
      </Accordian>
    </ScrollView>
  );
};
