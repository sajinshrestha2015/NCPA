import React from "react";
import { View, StyleSheet, Text, ScrollView } from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";
import { COLORS } from "@metlife-one/colors";
import { MetLifeButton } from "@metlife-one/button";
import PackageCard from "../../component/PackageCard";
import styles from "./Summary.style";

export const Summary = ({ navigation, route }) => {
  const { planName, age, data } = route.params;

  const defaultOptions = {
    significantDigits: 2,
    thousandsSeparator: ",",
    decimalSeparator: ".",
    symbol: "रु",
  };
  const currencyFormatter = (value, options) => {
    if (typeof value !== "number") value = 0.0;
    options = { ...defaultOptions, ...options };
    value = value.toFixed(options.significantDigits);

    const [currency, decimal] = value.split(".");
    return `${options.symbol} ${currency.replace(
      /\B(?=(\d{3})+(?!\d))/g,
      options.thousandsSeparator
    )}${options.decimalSeparator}${decimal}`;
  };

  const renderPackage = () => {
    return (
      <View style={[styles.packageCardContainer]}>
        <Text style={[styles.titleText]}>LifeCare - My Life</Text>
        <Text style={[styles.subTitle]}>
          Provides financial coverage in case of loss of life.
        </Text>
        <Text style={[styles.note]}>Coverage Amount</Text>
        <Text style={[styles.titleText]}>Rs. 240,000</Text>
        <Text style={[styles.hypertext]}>View More</Text>
      </View>
    );
  };

  const renderPackage1 = () => {
    return (
      <View style={[styles.packageCardContainer]}>
        <Text style={[styles.titleText]}>LifeCare - My Life</Text>
        <Text style={[styles.subTitle]}>
          Provides financial coverage in case of loss of life.
        </Text>
        <Text style={[styles.note]}>Coverage Amount</Text>
        <Text style={[styles.titleText]}>Rs. 240,000</Text>
        <Text style={[styles.hypertext]}>View More</Text>
      </View>
    );
  };

  return (
    <>
      <HeaderInnerPage title={null} onPressBack={() => navigation.goBack()} />
      <ScrollView style={styles.container}>
        <View style={[styles.premiumContainer]}>
          <Text style={[styles.text1]}>Your Estimated Annual Premium</Text>
          <Text style={[styles.text2]}>Rs. 3,800</Text>
          <View style={[styles.topLine]} />
          <View style={[styles.row]}>
            <Text style={[styles.text4, styles.flex1]}>
              Mode of Premium Payment
            </Text>
            <Text style={[styles.text4, styles.flex1]}>Policy Term</Text>
          </View>
          <View style={[styles.row]}>
            <Text style={[styles.text3, styles.flex1]}>
              {data.modeOfPremiumPayment
                ? data.modeOfPremiumPayment.label
                : "--"}
            </Text>
            <Text style={[styles.text3, styles.flex1]}>
              {data.policyTerm ? data.policyTerm.label : "10 Years"}
            </Text>
          </View>
        </View>
        <View style={[styles.detailsContainer]}>
          <Text style={[styles.selectedPlan]}>Selected Plan</Text>
          <View style={[styles.row]}>
            <Text style={[styles.planText]}>{planName}</Text>
          </View>
          <Text style={[styles.text5]}>Coverage Details</Text>
          <View style={[styles.topLine]} />
          <View style={[styles.row]}>
            <Text style={[styles.text4, styles.flex1, styles.paddingTop5]}>
              Age
            </Text>
            <Text style={[styles.text3, styles.flex2]}>{age ? age : 1}</Text>
          </View>
          <View style={[styles.row]}>
            <Text style={[styles.text4, styles.flex1]}>Sex</Text>
            <Text
              style={[
                styles.text3,
                styles.flex2,
                { textTransform: "capitalize" },
              ]}
            >
              {data.sex ? data.sex : "Male"}
            </Text>
          </View>
          <View style={[styles.row]}>
            <Text style={[styles.text4, styles.flex1]}>Coverage Amount</Text>
            <Text style={[styles.text3, styles.flex2]}>
              {data.coverageAmount
                ? currencyFormatter(data.coverageAmount, defaultOptions)
                : 1}
            </Text>
          </View>
        </View>
        <View style={[styles.packageContainer]}>
          <Text style={[styles.text5]}>Benefit Package(s)</Text>
          <PackageCard
            leftColor={[COLORS.dot3, COLORS.blue1]}
            cardStyle={{ height: 178 }}
            child={renderPackage()}
          >
            {" "}
          </PackageCard>
          <PackageCard
            leftColor={[COLORS.dot3, COLORS.blue1]}
            cardStyle={{ height: 178 }}
            child={renderPackage1()}
          >
            {" "}
          </PackageCard>
        </View>
        <View style={[styles.buttonContainer]}>
          <MetLifeButton
            isFullWidth
            variant="primary"
            testId="subumitBtn"
            accessibilityLabel="subumitBtn"
            text="Speak with an Agent"
            onPress={() => {
              navigation.navigate("ContactDetails", { from: "Product" });
            }}
            primary={true}
          />
          <MetLifeButton
            style={{ marginTop: 10 }}
            isFullWidth
            variant="secondary"
            testId="subumitBtn"
            accessibilityLabel="subumitBtn"
            text="Back To [Entry Point]"
            onPress={() => {
              navigation.navigate("PremiumLanding");
            }}
            primary={false}
          />
        </View>
      </ScrollView>
    </>
  );
};
