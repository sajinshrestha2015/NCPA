import React from "react";
import { View, Text } from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import styles from "./Content.style";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const LicenseExpiresSoonContent = ({ setShowModal, expiryDay }) => {
  const navigation = useNavigation();
  const onScanNow = async () => {
    setShowModal(false);

    const value = await AsyncStorage.getItem("@BinahResult");
    if (value) {
      //__DEV__ && console.log("not 1st time scan");
      navigation.navigate("ScanResult", {
        results: JSON.parse(value),
      });
    } else {
      //__DEV__ && console.log("1st time scan", value);
      navigation.navigate("BinahStepOne");
    }
  };
  return (
    <View style={[styles.container]}>
      <Text style={[styles.contentTitleText]}>
        Your Health Risk Assessment license expires in {expiryDay}{" "}
        {expiryDay == 1 ? "day" : "days"}.
      </Text>
      <Text style={[styles.contentDescText]}>
        Remember to take a face scan at least once a month to continue using
        Health Risk Assessment.
      </Text>
      <View style={[styles.row]}>
        <MetLifeButton
          variant="secondary"
          style={styles.expireSoonButton}
          text="Scan Later"
          onPress={() => setShowModal(false)}
        />
        <MetLifeButton
          variant="primary"
          style={styles.expireSoonButton}
          text="Scan Now"
          onPress={() => onScanNow()}
        />
      </View>
    </View>
  );
};
