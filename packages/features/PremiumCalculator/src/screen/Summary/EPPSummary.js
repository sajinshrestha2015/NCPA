import React, { useState, useEffect } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import "intl/locale-data/jsonp/en";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";
import { HeaderInnerPage } from "@metlife-one/header";
import { TextInfoCard2 } from "../../component/TextInfoCard2/TextInfoCard2";
import { MetLifeButton } from "@metlife-one/button";
import { ExitModal } from "@metlife-one/exitmodal";
import { getAge, getStringAge } from "../../util";
import { ENUMS } from "../../data/enums";
import { PremiumSummaryHeader } from "../../component/PremiumSummaryHeader";
import { leadGenAnalytics } from "@metlife-one/adobeanalytics";
import { useAuth } from "@metlife-apac/react-hooks";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
const CoverageItem = ({ style, title, value }) => (
  <View style={[styles.coverageItemContainer, style]}>
    <View style={{ width: 120, height: 22, justifyContent: "center" }}>
      <Text style={styles.coverageItemTitle}>{title}</Text>
    </View>
    <View style={{ height: 22, justifyContent: "center" }}>
      <Text style={styles.coverageItemSubtitle}>{value}</Text>
    </View>
  </View>
);

export const EPPSummary = ({ navigation, route }) => {
  const { planName, planIcon, data, response, dependentDob, dependentGender } =
    route.params;
  const [showExitModal, setShowExitModal] = useState(false);
  const { profile } = useAuth();

  useEffect(() => {
    // leadGenAnalytics("estimatedAnnualPremiumState", profile, null, planName);
    xdmEdgeSendEvent({
      eventType: "views", //views
      currentPage: "estimated annual premium/premium calc/np one",
      previousPage:
        "fill coverage details:" + planName + "/premium calc/np one",
      profile: profile,
      formName: planName + " Premium Calculator Form",
    });
  }, []);
  return (
    <>
      <HeaderInnerPage
        title={null}
        onPressBack={() => navigation.goBack()}
        onPressClose={() => setShowExitModal(true)}
      />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "space-between",
          flexDirection: "column",
        }}
      >
        {/* Estimated Section */}
        <PremiumSummaryHeader
          modeOfPremiumPayment={data.modeOfPremiumPayment}
          policyTerm={data.policyTerm}
          premiumValue={Number(
            response?.tenantQuotes.find(
              (r) => r.premiumTerm === data.modeOfPremiumPayment.toLowerCase()
            ).premiumAmount
          )}
        />

        {/* Selected Plan Section */}
        <View style={styles.planContainer}>
          <Text style={styles.planNameText}>Selected Plan</Text>
          <View style={styles.planNameContainer}>
            <Text style={styles.planNameTitle}>{planName}</Text>
            <Image style={styles.icon} source={planIcon} />
          </View>
          <View>
            <Text style={styles.coverageTitle}>Coverage Details</Text>
            <View
              style={[styles.divider, { marginTop: 8, marginBottom: 20 }]}
            />
            <View>
              <View style={{ marginBottom: 20 }}>
                <Text style={styles.coveragePersonTitle}>Parent</Text>
                <CoverageItem title="Age" value={getAge(data.dob)} />
                <CoverageItem
                  style={{ marginTop: 15 }}
                  title="Sex"
                  value={data.gender === ENUMS.GENDER.MALE ? "Male" : "Female"}
                />
              </View>
              <View>
                <Text style={styles.coveragePersonTitle}>Dependent</Text>
                <CoverageItem title="Age" value={getStringAge(dependentDob)} />
                <CoverageItem
                  style={{ marginTop: 15 }}
                  title="Sex"
                  value={
                    dependentGender === ENUMS.GENDER.MALE ? "Male" : "Female"
                  }
                />
              </View>
              <View
                style={[styles.divider, { marginTop: 20, marginBottom: 20 }]}
              />
              <CoverageItem
                title="Coverage Amount"
                value={`Rs. ${Number(
                  data.coverage.find(
                    (r) => r.typeCode === ENUMS.TYPE_CODE.EPP.EPP
                  ).coverageAmount
                ).toLocaleString()}`}
              />
            </View>
          </View>
        </View>

        {/* Benefit Rider Section */}
        {response.coverages.filter((item) => item.typeCode !== "EPP").length >
          0 && (
          <View style={styles.riderContainer}>
            <Text style={styles.riderTitle}>Benefit Rider(s)</Text>
            {data.coverage
              .filter((d) => d.typeCode !== ENUMS.TYPE_CODE.EPP.EPP)
              .map((r) => (
                <TextInfoCard2
                  style={{ marginBottom: 15 }}
                  key={r.typeCode}
                  buttonText={null}
                  title={
                    ENUMS.PLAN_NAME.EPP.RIDERS.find(
                      (t) => t.TYPE_CODE === r.typeCode
                    ).NAME
                  }
                  description={
                    ENUMS.PLAN_NAME.EPP.RIDERS.find(
                      (t) => t.TYPE_CODE === r.typeCode
                    ).DESCRIPTION
                  }
                  coverageAmount={`Rs. ${Number(
                    data.policyCoverageAmount
                  ).toLocaleString()}`}
                />
              ))}
          </View>
        )}

        {/* Button Container */}
        <View style={styles.buttonContainer}>
          <MetLifeButton
            style={{ marginBottom: 10 }}
            isFullWidth
            text="Speak with an Agent"
            onPress={() => {
              navigation.navigate("ContactDetails", { from: planName });
              xdmEdgeSendEvent({
                eventType: "interactions", //views
                cta: "Speak with an Agent",
                type: "other",
                currentPage: "estimated annual premium/premium calc/np one",
                previousPage:
                  "fill coverage details:" + planName + "/premium calc/np one",
                profile: profile,
                formName: planName + " Premium Calculator Form",
              });
            }}
          />
          <MetLifeButton
            isFullWidth
            variant="secondary"
            text="Back To [Entry Point]"
            onPress={() => {
              navigation.navigate("Home");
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
          />
        </View>
      </ScrollView>
      <ExitModal
        isVisible={showExitModal}
        onPressBackdrop={() => setShowExitModal(false)}
        onPressClose={() => setShowExitModal(false)}
        onPressPrimaryButton={() => navigation.navigate("Home")}
        onPressSecondaryButton={() => setShowExitModal(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  estimatedContainer: {
    paddingHorizontal: 16,
    marginTop: 30,
  },
  estimatedSmallTitle: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.darkestgray,
  },
  estimatedNumberSmall: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 25,
    letterSpacing: -0.5,
    color: COLORS.darkestgray,
  },
  estimatedNumberLarge: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 48,
    letterSpacing: -0.96,
    color: COLORS.darkestgray,
  },
  modeTitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.darkgray,
  },
  modeSubtitle: {
    fontFamily: fontFamily.NotoSans.SemiBold,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
  },
  divider: {
    height: 1,
    width: "100%",
    backgroundColor: COLORS.gray,
  },
  planContainer: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 30,
    marginBottom: 20,
  },
  planNameContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginTop: 6,
    marginBottom: 30,
  },
  planNameText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
  },
  planNameTitle: {
    flex: 1,
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    letterSpacing: -0.25,
    lineHeight: 28,
    color: COLORS.darkestgray,
  },
  icon: {
    width: 30,
    height: 30,
    marginLeft: 10,
  },
  coverageTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    lineHeight: 24,
    color: COLORS.darkestgray,
  },
  coveragePersonTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
    marginBottom: 20,
  },
  coverageItemContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  coverageItemTitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    letterSpacing: -0.24,
    color: COLORS.darkgray,
  },
  coverageItemSubtitle: {
    fontFamily: fontFamily.NotoSans.SemiBold,
    fontSize: 16,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
    textAlignVertical: "bottom",
  },
  riderContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  riderTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    lineHeight: 24,
    color: COLORS.darkestgray,
    marginBottom: 15,
  },
  buttonContainer: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 42,
  },
});
