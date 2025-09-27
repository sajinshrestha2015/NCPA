import React from "react";
import { View, Text, ScrollView, Image, Linking } from "react-native";
import styles from "./ScanResult.style";

export const HRALicenseContent = () => {
  return (
    <ScrollView style={[styles.generalInfoContainer]}>
      <View style={[styles.accordianBodyContainer]}>
        <Text style={[styles.modalSubtitleText]}>
          How does the license work?
        </Text>
        <Text style={[styles.modalDescText]}>
          The license enables you to access and utilize all Health Risk
          Assessment features. The number of licenses is limited, and they are
          available based on the face amount of your policy and its status. To
          keep your license active, you must perform at least 1 face scan per
          month.
        </Text>
        <Text style={[styles.modalSubtitleText]}>
          What happens when my license expires?
        </Text>
        <Text style={[styles.modalDescText]}>
          As soon as your license expires, all Health Risk Assessment features
          will become inaccessible. If you require further assistance, please
          reach out to your MetLife agent or contact our customer support team.
        </Text>
        <Text
          onPress={() => Linking.openURL("tel:+977015970166")}
          style={[styles.infoHyperlinkText]}
        >
          Call My Agent
        </Text>
        <Text
          onPress={() => Linking.openURL("tel:+977015970166")}
          style={[styles.infoHyperlinkText]}
        >
          Call Customer Support
        </Text>
      </View>
    </ScrollView>
  );
};
