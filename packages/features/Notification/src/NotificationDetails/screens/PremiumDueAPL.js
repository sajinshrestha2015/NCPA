import React from "react";
import { View, Text, StyleSheet, Linking } from "react-native";
import { COLORS } from "@metlife-one/colors";
import { fontSizes, fontFamily, fontStyles } from "@metlife-one/assets";
import {
  NotificationDataShape,
  NSProducts,
  OLProducts,
  UniversalLife,
} from "../../data/data-api-shape";
import { ModalWithWebview } from "@metlife-one/modalwithwebview";
import moment from "moment";
import { Button, MetLifeButton } from "@metlife-one/button";
import { useModal } from "@metlife-apac/react-hooks";

export const PremiumDueAPL = ({ data = NotificationDataShape }) => {
  const { isShowing, toggle } = useModal();

  let title = data?.descTitle;
  let description = data?.desc;
  let policyName = data?.policydetails?.planName;
  let policyNumber = data?.policydetails?.policyNumber;

  //Possible change in calculation to receive values from backend
  let interest =
    data?.policydetails?.premiumPayment?.amount !== null
      ? data?.policydetails?.premiumPayment?.amount * 0.12
      : null;

  //possible change in calculation
  let dueamount =
    data?.policydetails?.premiumPayment?.amount !== null ||
    data?.policydetails.lateFee !== null
      ? Number(data?.policydetails?.premiumPayment?.amount) + interest
      : null;

  const contactNumber = "+977-1-5970166";
  const paymentUrl = "https://epay.metlife.com.np/";
  const productFilter = false;
  const ContentRender = () => {
    switch (productFilter) {
      case true:
        return null;

      default:
        return (
          <View style={{ display: "flex" }}>
            <View>
              <View style={styles.bottomBorder}>
                <Text style={styles.header}>Policy Details</Text>
              </View>
              <View style={styles.table}>
                <Text style={styles.tableLabel}>Product Name</Text>
                <Text style={styles.tableValue}>{policyName}</Text>
              </View>
              <View style={styles.table}>
                <Text style={styles.tableLabel}>Policy Number</Text>
                <Text style={styles.tableValue}>{policyNumber}</Text>
              </View>
            </View>
            <View>
              <View style={styles.bottomBorder}>
                <Text style={styles.header}>Premium Payment</Text>
              </View>
              <View style={styles.table}>
                <Text style={styles.tableLabel}>Total Premium Due</Text>
                <Text style={styles.tableValue}>
                  <Text style={styles.currency}>{`Rs. `}</Text>
                  {data?.policydetails?.premiumPayment.amount === null
                    ? "Null Value Returned"
                    : Number(
                        data?.policydetails?.premiumPayment.amount
                      ).toLocaleString()}
                </Text>
              </View>
              <View style={styles.table}>
                <Text style={styles.tableLabel}>Total Interest Amount</Text>
                <Text style={styles.tableValue}>
                  <Text style={styles.currency}>{`Rs. `}</Text>
                  {interest.toLocaleString()}
                </Text>
              </View>
              <View style={styles.table}>
                <Text style={styles.tableLabel}>Interest Rate</Text>
                <Text style={styles.tableValue}>12% p.a.</Text>
              </View>

              <View style={styles.table}>
                <Text style={styles.tableLabel}>Total APL Amount</Text>
                <Text style={styles.tableValue}>
                  <Text style={styles.currency}>{`Rs. `}</Text>
                  {dueamount === null
                    ? "Null Value Returned"
                    : Number(dueamount).toLocaleString()}
                </Text>
              </View>
            </View>
          </View>
        );
    }
  };

  const ButtonRender = () => {
    switch (productFilter) {
      case false:
        return (
          <MetLifeButton
            isFullWidth
            testId="makerepayment"
            accessibilityLabel="makerepayment"
            text="Make Repayment"
            onPress={toggle}
            primary={true}
          />
        );
      default:
        return (
          <MetLifeButton
            isFullWidth
            testId="contactcustomersupport"
            accessibilityLabel="contactcustomersupport"
            text="Contact Customer Support"
            onPress={() => {
              Linking.openURL(`tel:${contactNumber}`);
            }}
            primary={true}
          />
        );
    }
  };
  return (
    <View style={styles.container}>
      <View>
        <View style={{ paddingVertical: 10 }}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
        <ContentRender />
      </View>
      <View style={[styles.buttonContainer]}>
        <ButtonRender />
      </View>
      <ModalWithWebview
        isVisible={isShowing}
        hyperlink={paymentUrl}
        title={null}
        onPressClose={toggle}
        onPressBackdrop={toggle}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flex: 1,
    justifyContent: "space-between",
  },
  title: {
    color: COLORS.darkestgray,
    fontSize: fontSizes.h2,
    textAlign: "left",
    fontFamily: fontFamily.MetLifeCircular.Bold,
    lineHeight: 28,
    letterSpacing: -0.25,
  },
  description: {
    color: COLORS.darkestgray,
    fontSize: fontSizes.body,
    textAlign: "left",
    lineHeight: 23,
    letterSpacing: -0.16,
    fontFamily: fontFamily.NotoSans.Regular,
    paddingVertical: 10,
  },
  header: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: fontSizes.h3,
    lineHeight: 24,
    letterSpacing: 0,
    textAlign: "left",
    color: COLORS.darkestgray,
  },
  bottomBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray,
    paddingBottom: 6,
  },
  table: {
    flexDirection: "row",
    paddingVertical: 10,
  },
  tableLabel: {
    flex: 3,
    textAlign: "left",
    color: COLORS.darkgray,
    fontSize: fontSizes.labels,
    fontFamily: fontFamily.NotoSans.Regular,
    letterSpacing: 0.24,
    lineHeight: 17,
  },
  tableValue: {
    flex: 7,
    textAlign: "left",
    color: COLORS.darkestgray,
    fontSize: fontSizes.body,
    fontFamily: fontFamily.NotoSans.SemiBold,
    letterSpacing: -0.16,
    lineHeight: 23,
  },
  currency: {
    color: COLORS.darkestgray,
    textAlign: "left",
    fontSize: 16,
    fontFamily: fontFamily.NotoSans.Regular,
    letterSpacing: -0.16,
    lineHeight: 23,
  },
  buttonContainer: {
    alignItems: "flex-end",
  },
});
