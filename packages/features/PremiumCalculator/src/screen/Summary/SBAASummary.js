import React, { useEffect } from "react";
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  Image,
  Dimensions,
} from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";
import { COLORS } from "@metlife-one/colors";
import { fontFamily, fontSizes } from "@metlife-one/assets";
import { MetLifeButton } from "@metlife-one/button";
import { TextInfoCard2, TextInfoCard1 } from "@metlife-one/cards";
import { ExitModal } from "@metlife-one/exitmodal";
import { useModal } from "@metlife-apac/react-hooks";
import { RiderLimitCheck } from "../../util";
import { PremiumSummaryHeader } from "../../component/PremiumSummaryHeader";
import { leadGenAnalytics } from "@metlife-one/adobeanalytics";
import { useAuth } from "@metlife-apac/react-hooks";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
export const SBAASummary = ({ navigation, route }) => {
  const { planName, age, icon, data, response } = route.params;
  const { toggle, isShowing } = useModal();
  const { profile } = useAuth();

  useEffect(() => {
    // leadGenAnalytics("estimatedAnnualPremiumState", profile, null, planName);
    xdmEdgeSendEvent({
      eventType: "views", //views
      currentPage: "estimated annual premium/premium calc/np one",
      previousPage:
        "fill coverage details:" + planName + "/premium calc/np one",
      formName: planName + " Premium Calculator Form",
      profile: profile,
    });
  }, []);

  const PremiumValue = response.tenantQuotes.filter(
    (value) => value.premiumTerm === data.modeOfPremiumPayment.value
  );
  //res is an array with a single object
  const PremiumAmount = PremiumValue[0].premiumAmount;
  const defaultOptions = {
    thousandsSeparator: ",",
    symbol: "Rs.",
  };
  const currencyFormatter = (value, options) => {
    if (typeof value !== "number") value = 0;
    options = { ...defaultOptions, ...options };
    value = value.toFixed(options);

    const [currency] = value.split(".");
    return `${options.symbol} ${currency.replace(
      /\B(?=(\d{3})+(?!\d))/g,
      options.thousandsSeparator
    )}`;
  };

  return (
    <>
      <HeaderInnerPage
        title={null}
        onPressBack={() => navigation.goBack()}
        onPressClose={toggle}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "space-between",
          flexDirection: "column",
        }}
      >
        <PremiumSummaryHeader
          modeOfPremiumPayment={data.modeOfPremiumPayment.label}
          premiumValue={PremiumAmount}
          policyTerm={data.policyTerm.value}
        />
        <View style={[styles.detailsContainer]}>
          <Text style={[styles.selectedPlan]}>Selected Plan</Text>
          <View
            style={[
              styles.row,
              { justifyContent: "space-between", alignItems: "flex-start" },
            ]}
          >
            <Text style={[styles.planText, { flexWrap: "wrap", flex: 10 }]}>
              {planName}
            </Text>
            <Image source={icon} style={{ width: 30, height: 30, flex: 1 }} />
          </View>
          <Text style={[styles.text5]}>Coverage Details</Text>
          <View style={[styles.topLine]} />
          <View style={[styles.row, styles.contentSpacing]}>
            <Text style={[styles.label, styles.flex1]}>Age</Text>
            <Text style={[styles.value, styles.flex2]}>{age ? age : 1}</Text>
          </View>
          <View style={[styles.row, styles.contentSpacing]}>
            <Text style={[styles.label, styles.flex1]}>Sex</Text>
            <Text
              style={[
                styles.value,
                styles.flex2,
                { textTransform: "capitalize" },
              ]}
            >
              {data.sex === "1" ? "Male" : "Female"}
            </Text>
          </View>
          <View style={[styles.row, styles.contentSpacing]}>
            <Text style={[styles.label, styles.flex1]}>Coverage Amount</Text>
            <Text style={[styles.value, styles.flex2]}>
              {data.coverageAmount
                ? currencyFormatter(data.coverageAmount, defaultOptions)
                : 1}
            </Text>
          </View>
        </View>
        <View style={[styles.packageContainer]}>
          {(data.accidentalDeathRider ||
            data.LifetimeIncomeRider.typeCode !== null ||
            data.personalAccidentRider ||
            data.waiverPremiumRider) && (
            <>
              <Text style={[styles.text5, { paddingBottom: 15 }]}>
                Benefit Riders(s)
              </Text>
              {data.personalAccidentRider && (
                <TextInfoCard2
                  title="Personal Accident"
                  description="Provides additional benefit due to accidental death /permanent disability within policy term"
                  subtitle="Coverage Amount"
                  subDesc={currencyFormatter(
                    Number(RiderLimitCheck(data.coverageAmount, "15000000")),
                    defaultOptions
                  )}
                  cta={null}
                  lines={6}
                />
              )}
              {data.accidentalDeathRider && (
                <TextInfoCard2
                  customContainerStyle={{ marginTop: 15 }}
                  title="Accidental Death Benefit"
                  description="Additional sum paid in case of insured's accidental death"
                  subtitle="Coverage Amount"
                  subDesc={currencyFormatter(
                    Number(RiderLimitCheck(data.coverageAmount, "1000000")),
                    defaultOptions
                  )}
                  cta={null}
                  lines={6}
                />
              )}
              {data.LifetimeIncomeRider.typeCode !== null && (
                <TextInfoCard2
                  customContainerStyle={{ marginTop: 15 }}
                  title="Life Time Income"
                  description="Lifetime monthly income with a 20-year minimum guarantee."
                  subtitle="Coverage Amount"
                  subDesc={currencyFormatter(
                    data.LifetimeIncomeRider.coverageAmount,
                    defaultOptions
                  )}
                  cta={null}
                  lines={6}
                />
              )}
              {data.waiverPremiumRider && (
                <TextInfoCard2
                  customContainerStyle={{ marginTop: 15 }}
                  title="Waiver of Premium Rider"
                  description="Waive premium in case of permanent disability due to sickness or accident"
                  subtitle="Coverage Amount"
                  subDesc={`Rs. ${Number(PremiumAmount).toLocaleString()}`}
                  cta={null}
                  lines={6}
                />
              )}
            </>
          )}
        </View>
        <View
          style={[styles.buttonContainer, { backgroundColor: COLORS.white }]}
        >
          <MetLifeButton
            isFullWidth
            variant="primary"
            testId="subumitBtn"
            accessibilityLabel="subumitBtn"
            text="Speak with an Agent"
            onPress={() => {
              navigation.navigate("ContactDetails", { from: planName });
              // leadGenAnalytics(
              //   "estimatedAnnualPremiumSpeak",
              //   profile,
              //   null,
              //   planName
              // );
              xdmEdgeSendEvent({
                eventType: "interactions", //views
                cta: "Speak with an Agent",
                type: "other",
                currentPage: "estimated annual premium/premium calc/np one",
                previousPage:
                  "fill coverage details:" + planName + "/premium calc/np one",
                formName: planName + " Premium Calculator Form",
                profile: profile,
              });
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
              navigation.navigate("Home");
              // leadGenAnalytics(
              //   "estimatedAnnualPremiumReturn",
              //   profile,
              //   null,
              //   planName
              // );
              xdmEdgeSendEvent({
                eventType: "interactions", //views
                cta: "Back To [Entry Point]",
                type: "other",
                currentPage: "estimated annual premium/premium calc/np one",
                previousPage:
                  "fill coverage details:" + planName + "/premium calc/np one",
                formName: planName + " Premium Calculator Form",
                profile: profile,
              });
            }}
            primary={false}
          />
        </View>
        <ExitModal
          isVisible={isShowing}
          onPressClose={toggle}
          onPressPrimaryButton={() => navigation.pop(2)}
          onPressSecondaryButton={toggle}
          descriptionText={null}
        />
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {},
  contentSpacing: { marginVertical: 10 },
  premiumContainer: {
    padding: 20,
  },
  premiumAmount: {
    fontSize: 48,
    fontFamily: fontFamily.MetLifeCircular.Medium,
    textAlign: "left",
    letterSpacing: -0.96,
    color: COLORS.darkestgray,
  },
  row: {
    display: "flex",
    flexDirection: "row",
    alignItems: "baseline",
  },
  topLine: {
    borderTopColor: COLORS.gray,
    borderTopWidth: 1,
    marginVertical: 10,
  },
  flex1: {
    flex: 1,
  },
  flex2: {
    flex: 2,
  },
  premiumTitle: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: fontSizes.labels,
    color: COLORS.darkestgray,
    letterSpacing: 0,
    lineHeight: 18,
    textAlign: "left",
  },
  text2: {
    fontFamily: fontFamily.MetLifeCircular.Medium,
    fontSize: fontSizes.h2,
    color: COLORS.darkestgray,
    letterSpacing: -0.5,

    textAlign: "left",
  },
  value: {
    fontFamily: fontFamily.NotoSans.SemiBold,
    fontSize: fontSizes.body,
    color: COLORS.darkestgray,
    letterSpacing: -0.16,
    lineHeight: 23,
  },
  label: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: fontSizes.labels,
    color: COLORS.darkgray,
    letterSpacing: 0.24,
    lineHeight: 17,
    textAlign: "left",
  },
  text5: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: fontSizes.h3,
    color: COLORS.darkestgray,
    textAlign: "left",
    lineHeight: 24,
  },
  selectedPlan: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: fontSizes.body,
    color: COLORS.darkestgray,
    letterSpacing: -0.16,
    lineHeight: 23,
    textAlign: "left",
    paddingBottom: 6,
  },
  planText: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: fontSizes.h2,
    color: COLORS.darkestgray,
    letterSpacing: -0.25,
    lineHeight: 28,
    paddingBottom: 30,
  },
  hypertext: {
    color: COLORS.blue2,
    fontSize: 16,
    fontFamily: "Noto Sans",
    fontWeight: "bold",
    marginTop: 10,
  },
  normalText: {
    color: COLORS.darkestgray,
    fontSize: 16,
    fontFamily: "Noto Sans",
  },
  detailsContainer: {
    backgroundColor: COLORS.white,
    padding: 20,
  },
  packageContainer: {
    padding: 16,
  },
  buttonContainer: {
    padding: 20,
  },
  packageCardContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    shadowColor: "#0000001A",
    shadowOpacity: 2,
    margin: 5,
    padding: 15,
  },
  icon: {
    width: 30,
    height: 30,
  },
  gap: {
    paddingRight: 16,
  },
});
