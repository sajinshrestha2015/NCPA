import React, { useState } from "react";
import { View, Text, ScrollView, Platform, Linking } from "react-native";
import styles from "./NotificationDetails.style";

import { MetLifeButton } from "@metlife-one/button";
import { HeaderInnerPage } from "@metlife-one/header";

export const NotificationDetails = ({ navigation, route }) => {
  const { title, desc, details, type, data } = route.params;
  const [showModal, setShowModal] = useState(false);
  const [url, setUrl] = useState(null);

  const [isDeclined, setIsDeclined] = useState(false);
  const [isApproved, setIsApproved] = useState(false);
  const [isOverdue, setIsOverdue] = useState(false);
  const [isOnlyMsg, setIsOnlyMsg] = useState(false);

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

  return (
    <View style={styles.container}>
      <HeaderInnerPage
        title="Message"
        onPressBack={() => navigation.goBack()}
        showCloseButton={false}
      />

      <View style={styles.viewWrap}>
        {isOnlyMsg ? (
          <Text style={styles.title}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </Text>
        ) : (
          <Text style={styles.title}>
            Your application has been{" "}
            {isDeclined
              ? "declined"
              : isApproved
              ? "approved"
              : isOverdue
              ? "overdue"
              : "received"}
          </Text>
        )}
        {isDeclined || isOverdue ? (
          <View>
            <Text style={styles.message}>
              {isOverdue
                ? "Please make payment as soon as possible to avoid late fee charges and policy lapse. There will be conditions and charges to revive the lapsed policy."
                : "We regret to inform you that your application to reinstate policy has been declined."}
            </Text>
            <Text style={styles.message}>
              {isOverdue
                ? "Should you require any assistance, please contact our Customer Support."
                : "Please contact our Customer Support to understand the reason your application was declined."}
            </Text>
          </View>
        ) : (
          <View>
            <Text style={styles.message}>
              {isApproved
                ? "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor incididunt ut labore et dolore magna aliqua."
                : isOnlyMsg
                ? "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
                : "Your application to reinstate policy has been received."}
            </Text>
          </View>
        )}
        {!isApproved && !isOverdue && !isOnlyMsg && (
          <View style={styles.row}>
            <View style={styles.flexTxt}>
              <Text style={styles.refTxt}>Reference{"\n"}Number</Text>
            </View>
            <View style={styles.left}>
              <Text style={styles.refNumTxt}>600020833</Text>
            </View>
          </View>
        )}

        {!isOnlyMsg && (
          <View>
            <View style={styles.borderView}>
              <Text style={styles.secondaryTitle}>Policy Details</Text>
            </View>
            <View style={styles.row}>
              <View style={styles.flexTxt}>
                <Text style={styles.refTxt}>
                  {isOverdue ? "Product name" : "Policy"}
                </Text>
              </View>
              <View style={styles.left}>
                <Text style={styles.refNumTxt}>Future Care DPS</Text>
              </View>
            </View>
            <View style={styles.row}>
              <View style={styles.flexTxt}>
                <Text style={styles.refTxt}>Policy{"\n"}Number</Text>
              </View>
              <View style={styles.left}>
                <Text style={styles.refNumTxt}>60002083</Text>
              </View>
            </View>
          </View>
        )}
      </View>

      <View style={styles.buttonContainer}>
        {isDeclined || isApproved || isOverdue || isOnlyMsg ? (
          <MetLifeButton
            variant="primary"
            text={
              isApproved
                ? "View Policy Details"
                : isOnlyMsg
                ? "Close"
                : "Call Customer Support"
            }
            onPress={supportHandler}
          />
        ) : (
          <View>
            <MetLifeButton
              style={{}}
              variant="primary"
              text="View Details in PDF Format"
              // onPress={onPressLogout}
            />
            <MetLifeButton
              style={styles.secondaryBtn}
              variant="secondary"
              text="View Policy Details"
              // onPress={onPressCancel}
            />
          </View>
        )}
      </View>
    </View>
  );
};
