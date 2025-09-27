import React from "react";
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import { Accordian } from "@metlife-one/accordian";
import LinearGradient from "react-native-linear-gradient";
import styles from "./ScanResult.style";

export const HeartRateInfoContent = () => {
  return (
    <ScrollView style={[styles.generalInfoContainer]}>
      <Accordian title="What is heart rate?" show={false}>
        <View style={[styles.accordianBodyContainer]}>
          <Text style={[styles.modalDescText]}>
            The number of times a person’s heart beats per minute. {"\n\n"}For a
            healthy adult, the normal resting heart rate is 60 to 100. A healthy
            heart rate reflects good blood circulation, which helps deliver
            oxygen and nutrients and remove carbon dioxide and waste products
            the body doesn’t need.
          </Text>
          <Text style={[styles.modalBoldText]}>Heart Rate Range (bpm)</Text>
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
              <Text style={[styles.pointText]}>{"60 - 100"}</Text>
            </View>
            <View>
              <LinearGradient
                colors={["#DB0A5B", "#DB0A5B"]}
                style={styles.heartRateGradient3}
              ></LinearGradient>
              <Text style={[styles.scoreRangeBoldText]}>High</Text>
              <Text style={[styles.pointText]}>{"100 >"}</Text>
            </View>
          </View>
        </View>
      </Accordian>
      <Accordian title="Factors that affect heart rate." show={false}>
        <View style={[styles.accordianBodyContainer]}>
          <Text style={[styles.modalDescText]}>
            Normal resting rates can differ between people. Furthermore, heart
            rates are lower when at rest and increase during exercise. Moreover,
            this rate can change with different situations such as the weather,
            body position, emotions, body size, medication, and the use of
            caffeine and nicotine. {"\n\n"}At rest, a fast Heart Rate may
            indicate acute health conditions such as an infection, dehydration,
            stress, anxiety, thyroid disorder, shock, anaemia, or certain heart
            conditions. Moreover, it can predict long-term risk for
            cardiovascular events. A low Heart Rate is common for people who
            exercise frequently and participate in athletics. {"\n\n"}Tracking
            Heart Rate can provide insight into fitness levels, heart health,
            and emotional health. {"\n\n"}Moreover, for individuals taking
            medication for cardiovascular conditions, daily Heart Rate
            measurements can assist the doctor in advising on the proper course
            of treatment. A healthy heartbeat is important in protecting cardiac
            health. If you feel that your heart is beating out of rhythm (too
            fast or too slow), speak to a doctor about your symptoms.
          </Text>
        </View>
      </Accordian>
    </ScrollView>
  );
};
