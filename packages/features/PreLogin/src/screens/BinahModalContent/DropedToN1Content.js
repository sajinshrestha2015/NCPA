import React from "react";
import { View, Text, Linking } from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import styles from "./Content.style";
import { useNavigation } from "@react-navigation/native";

export const DropedToN1Content = () => {
  const navigation = useNavigation();
  return (
    <View style={[styles.container]}>
      <Text style={[styles.contentTitleText]}>
        Health Risk Assessment is currently unavailable to you.
      </Text>
      <Text style={[styles.contentDescText]}>
        For more information, please get in touch with us or visit the 360Health
        detail page.
      </Text>
      <MetLifeButton
        variant="primary"
        style={styles.button}
        text="Get in Touch"
        isFullWidth={true}
        onPress={() => navigation.navigate("ContactDetails", { from: "Binah" })}
      />
      <MetLifeButton
        variant="secondary"
        style={styles.button}
        text="Visit Detail Page"
        isFullWidth={true}
        onPress={() => navigation.navigate("Health360Details")}
      />
    </View>
  );
};
