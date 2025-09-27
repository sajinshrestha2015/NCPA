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

export const PolicyLapsed = ({ data = NotificationDataShape }) => {
  const { isShowing, toggle } = useModal();

  let title = data?.descTitle;
  let description = data?.desc;
  let policyName = data?.policydetails?.planName;
  let policyNumber = data?.policydetails?.policyNumber;

  //For lapsed NSP products
  let amount =
    data?.policydetails?.premiumPayment?.amount !== null ||
    data?.policydetails.lateFee !== null
      ? Number(data?.policydetails?.premiumPayment?.amount) +
        Number(data?.policydetails.lateFee)
      : null;
  let duedate = data?.policydetails?.premiumPayment?.duedate;
  let paymentMethod = data?.policydetails?.premiumPayment?.paymentMethod;

  const contactNumber = "+977-1-5970166";
  const paymentUrl = "https://epay.metlife.com.np/";

  const isNonSavingProduct = NSProducts.includes(policyName);
  const isSIPayment = paymentMethod === "SI" ? true : false;

  const ContentRender = () => {
    switch (isNonSavingProduct) {
      case true:
        return (
          <>
            <View style={{ paddingVertical: 10 }}>
              <Text style={styles.title}>{title}</Text>
              <Text style={styles.description}>{description}</Text>
            </View>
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
                  <Text style={styles.tableLabel}>Amount</Text>
                  <Text style={styles.tableValue}>
                    <Text style={styles.currency}>{`Rs. `}</Text>
                    {amount === null ? "--" : amount.toLocaleString()}
                  </Text>
                </View>
                <View style={styles.table}>
                  <Text style={styles.tableLabel}>Due Date</Text>
                  <Text style={styles.tableValue}>
                    {moment(duedate).format("DD MMMM, YYYY")}
                  </Text>
                </View>
                <View style={styles.table}>
                  <Text style={styles.tableLabel}>Payment Method</Text>
                  <Text style={styles.tableValue}>
                    {isSIPayment === true ? "Standing Instruction" : "-"}
                  </Text>
                </View>
              </View>
            </View>
          </>
        );

      default:
        return (
          <>
            <View style={{ paddingVertical: 10 }}>
              <Text style={styles.title}>{title}</Text>
              <Text style={styles.description}>{description}</Text>
              <Text style={styles.description}>
                Should you require any assistance, please contact our customer
                support.
              </Text>
            </View>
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
            </View>
          </>
        );
    }
  };

  const ButtonRender = () => {
    switch (isNonSavingProduct) {
      case true:
        return (
          <MetLifeButton
            isFullWidth
            testId="paypremium"
            accessibilityLabel="paypremium"
            text="Pay Premium"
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
            text="Call Customer Support"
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
