import React from "react";
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import { Accordian } from "@metlife-one/accordian";
import LinearGradient from "react-native-linear-gradient";
import styles from "./ScanResult.style";

export const BloodPressureInfoContent = () => {
  return (
    <ScrollView style={[styles.generalInfoContainer]}>
      <Accordian title="What is Blood Pressure?" show={false}>
        <View style={[styles.accordianBodyContainer]}>
          <Text style={[styles.modalDescText]}>
            A vital sign that measures the pressure of circulating blood against
            artery walls. {"\n\n"}For a healthy adult, the normal systolic blood
            pressure is 100 to 129. A healthy blood pressure level reflects good
            blood flow in the body.
          </Text>
          <Text style={[styles.modalBoldText]}>Systolic (mmHg)</Text>
          <View style={[styles.flexRow]}>
            <View>
              <LinearGradient
                colors={["#DB0A5B", "#DB0A5B"]}
                style={styles.heartRateGradient1}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>Low</Text>
              <Text style={[styles.pointText]}>{"< 100"}</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#00AFA0", "#00AFA0"]}
                style={styles.heartRateGradient2}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>Normal</Text>
              <Text style={[styles.pointText]}>{"100 - 129"}</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#DB0A5B", "#DB0A5B"]}
                style={styles.heartRateGradient3}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>High</Text>
              <Text style={[styles.pointText]}>{"129 >"}</Text>
            </View>
          </View>
          <Text style={[styles.modalBoldText]}>Diastolic (mmHg)</Text>
          <View style={[styles.flexRow]}>
            <View>
              <LinearGradient
                colors={["#DB0A5B", "#DB0A5B"]}
                style={styles.heartRateGradient1}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>Low</Text>
              <Text style={[styles.pointText]}>{"< 60"}</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#00AFA0", "#00AFA0"]}
                style={styles.heartRateGradient2}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>Normal</Text>
              <Text style={[styles.pointText]}>{"60 - 80"}</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#DB0A5B", "#DB0A5B"]}
                style={styles.heartRateGradient3}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>High</Text>
              <Text style={[styles.pointText]}>{"80 >"}</Text>
            </View>
          </View>
        </View>
      </Accordian>
      <Accordian title="Factors that affect Blood Pressure." show={false}>
        <View style={[styles.accordianBodyContainer]}>
          <Text style={[styles.modalDescText]}>
            Blood Pressure measures the pressure of circulating blood against
            artery walls, and it is measured by two numbers. The first number,
            or systolic pressure, refers to the pressure inside the artery when
            the heart contracts and pumps blood throughout the body. The second
            number, or diastolic pressure, refers to the pressure inside the
            artery when the heart is at rest and is filling with blood. {"\n\n"}
            Most people don’t know if they have high Blood Pressure – especially
            since there may be no noticeable warning signs or symptoms – and
            therefore the Blood Pressure must be measured. {"\n\n"}Blood
            pressure changes in response to different activities and is
            recommended to be measured while at rest. Consistently high blood
            pressure readings may result in a diagnosis of high blood pressure
            (hypertension), which poses a higher risk for health problems such
            as heart disease, heart attack, and stroke. In most cases, high
            blood pressure has no defined cause, and it is called primary
            hypertension. However, it is related to unhealthy lifestyles such as
            physical inactivity, stressful life, obesity, shift work, pregnancy,
            etc. It should be emphasized that Blood Pressure can be managed
            through diagnosis, lifestyle changes, medication and long-term
            monitoring. Blood Pressure is categorized as low, normal, or
            elevated: low blood pressure is defined as systolic pressure of less
            than 100, normal blood pressure is defined as systolic pressure
            of100 to 129, while elevated blood pressure is defined as systolic
            pressure of 130 or higher. {"\n\n"}These numbers should be used as a
            guide only. A single Blood Pressure measurement that is higher than
            normal is not necessarily an indication of a problem. Your doctor
            will want to see multiple Blood Pressure measurements over several
            days or weeks before making a diagnosis of high blood pressure and
            commencing treatment.
          </Text>
        </View>
      </Accordian>
    </ScrollView>
  );
};
