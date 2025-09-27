import React from "react";
import { View, Text } from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import styles from "./Content.style";
import moment from "moment";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from "@metlife-apac/react-hooks";

export const LicenseExtendedContent = ({ onClickAcknowledge, expiryDate }) => {
  const navigation = useNavigation();
  const { profile } = useAuth();
  const acknowledgeClicked = () => {
    onClickAcknowledge();
    AsyncStorage.setItem("@PrevProfile", JSON.stringify(profile));
    navigation.navigate("BinahStepTwo");
  };
  return (
    <View style={[styles.container]}>
      <Text style={[styles.contentTitleText]}>
        Your Health Risk Assessment license has been extended.
      </Text>
      <Text style={[styles.contentDescText]}>
        Thank you for staying with us, your license is valid until{" "}
        <Text style={{ fontWeight: "bold" }}>
          {moment(expiryDate).format("DD MMMM, YYYY")}
        </Text>
        . Remember to scan your face once a month to keep your license active.
      </Text>
      <MetLifeButton
        variant="primary"
        isFullWidth={true}
        style={styles.button}
        text="Acknowledge"
        onPress={() => {
          acknowledgeClicked();
        }}
      />
    </View>
  );
};
