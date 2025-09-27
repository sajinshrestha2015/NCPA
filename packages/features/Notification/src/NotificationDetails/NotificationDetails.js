import React, { useState } from "react";
import { View, Text, ScrollView, Platform, Linking } from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";
import styles from "./NotificationDetails.style";
import {
  PolicyLapsed,
  PolicyMatured,
  PolicyAbouttoMature,
  PremiumOverdue,
  PremiumDue30,
  PremiumDueAPL,
} from "./screens";

export const NotificationDetails = ({ navigation, route }) => {
  const { title, desc, details, type, data } = route.params;
  const [showModal, setShowModal] = useState(false);
  const [url, setUrl] = useState(null);

  const onClickPayPremium = () => {
    setShowModal(true);
    setUrl("https://epay.metlife.com.np/");
  };

  const supportHandler = () => {
    let number = "";
    if (Platform.OS === "ios") {
      number = `telprompt:${"+977-1-5970166"}`;
    } else {
      number = `tel:${"+977-1-5970166"}`;
    }
    Linking.openURL(number);
  };

  const NotificationDetailsContent = ({ type = null }) => {
    switch (type) {
      case "PREMIUM_DUE_APL":
        return <PremiumDueAPL data={data} />;
      case "PREMIUM_DUE_NEXT_30":
        return <PremiumDue30 data={data} />;
      case "PREMIUM_OVER_DUE":
        return <PremiumOverdue data={data} />;
      case "POLICY_ABOUT_TO_MATURED":
        return <PolicyAbouttoMature data={data} />;
      case "POLICY_LAPSED":
        return <PolicyLapsed data={data} />;
      case "POLICY_MATURED":
        return <PolicyMatured data={data} />;
      default:
        return (
          <>
            <View>
              <Text style={[styles.title]}>
                {title?.replace(/\s{2,}/g, " ")}
              </Text>
              <Text style={[styles.message]}>
                {desc?.replace(/\s{2,}/g, " ")}
              </Text>
            </View>
          </>
        );
    }
  };
  return (
    <>
      <HeaderInnerPage
        title="Message"
        onPressBack={() => navigation.goBack()}
        showCloseButton={false}
      />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          flex: 1,
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <NotificationDetailsContent type={data?.type} />
      </ScrollView>
    </>
  );
};
