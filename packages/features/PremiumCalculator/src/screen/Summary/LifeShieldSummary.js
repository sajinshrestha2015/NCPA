import React, { useEffect } from "react";
import { View, StyleSheet, Text, ScrollView, Image } from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";
import { TextInfoCard2 } from "@metlife-one/cards";
import { COLORS } from "@metlife-one/colors";
import { MetLifeButton } from "@metlife-one/button";
import * as assets from "@metlife-one/assets";
import { fontFamily, fontSizes } from "@metlife-one/assets";
import { ExitModal } from "@metlife-one/exitmodal";
import { useModal } from "@metlife-apac/react-hooks";
import { PremiumSummaryHeader } from "../../component/PremiumSummaryHeader";
import { useAuth } from "@metlife-apac/react-hooks";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
export const LifeShieldSummary = ({ navigation, route }) => {
  const {
    planName,
    age,
    icon,
    policyTerm,
    job,
    mode,
    selectedPackage,
    gender,
    data,
    response,
  } = route.params;
  const { toggle, isShowing } = useModal();

  const PremiumValueObject = response.tenantQuotes.filter(
    (item) => item.premiumTerm === mode.value
  );
  const PremiumAmount = PremiumValueObject[0].premiumAmount;
  const { profile } = useAuth();
  useEffect(() => {
    // leadGenAnalytics(
    //   "estimatedAnnualPremiumState",
    //   profile,
    //   null,
    //   "Life Shield"
    // );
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
          modeOfPremiumPayment={mode.label}
          policyTerm={policyTerm}
          premiumValue={Math.round(Number(PremiumAmount))}
        />

        <View style={[styles.detailsContainer]}>
          <Text style={[styles.selectedPlan]}>Selected Plan</Text>
          <View
            style={[
              styles.row,
              { justifyContent: "space-between", marginBottom: 30 },
            ]}
          >
            <Text style={[styles.planText, { flexWrap: "wrap", flex: 10 }]}>
              Life Shield (5 years Term) - {planName}
            </Text>
            <Image source={icon} style={{ width: 30, height: 30, flex: 1 }} />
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
              {gender === "1" ? "Male" : "Female"}
            </Text>
          </View>
          <View style={[styles.row]}>
            <Text style={[styles.text4, styles.flex1]}>Occupation</Text>
            <Text style={[styles.text3, styles.flex2]}>
              {job ? `${job.label} (Class ${job.class})` : "--"}
            </Text>
          </View>
        </View>
        {/* package details */}
        <View style={styles.detailsContainer}>
          <Text style={styles.text5}>{selectedPackage.label}</Text>
          <View style={[styles.topLine]} />
          <View>
            <Text style={[styles.text1, { marginTop: 15 }]}>
              Natural Death (ND)
            </Text>
            <View style={[styles.row]}>
              <Text style={[styles.text4, styles.flex1]}>Coverage Amount</Text>
              <Text style={[styles.flex2]}>
                <Text style={[styles.currencySymbol]}>Rs.</Text>
                <Text style={styles.text3}>
                  {`${selectedPackage.benefits.ND}`}
                </Text>
              </Text>
            </View>
          </View>
          {selectedPackage.benefits.AD && (
            <View>
              <Text style={[styles.text1]}>
                Accidental Death, Dismemberment & Permanent Total Disability
                (AD, D & PTD)
              </Text>
              <View style={[styles.row]}>
                <Text style={[styles.text4, styles.flex1]}>
                  Coverage Amount
                </Text>
                <Text style={[styles.flex2]}>
                  <Text style={[styles.currencySymbol]}>Rs.</Text>
                  <Text style={styles.text3}>
                    {`${selectedPackage.benefits.AD}`}
                  </Text>
                </Text>
              </View>
            </View>
          )}
          {selectedPackage.benefits.ADLT && (
            <View>
              <Text style={[styles.text1]}>
                Accidental Death, Dismemberment & Permanent Total Disability
                (AD, D & PTD) - Life Time Income
              </Text>
              <View style={[styles.row]}>
                <Text style={[styles.text4, styles.flex1]}>
                  Coverage Amount
                </Text>
                <Text style={[styles.flex2]}>
                  <Text style={[styles.currencySymbol]}>Rs.</Text>
                  <Text style={styles.text3}>
                    {`${selectedPackage.benefits.ADLT}`}
                  </Text>
                </Text>
              </View>
            </View>
          )}
          {selectedPackage.benefits.AMR && (
            <View>
              <Text style={[styles.text1]}>
                Accidental Medical Reimbursement (AMR)
              </Text>
              <View style={[styles.row]}>
                <Text style={[styles.text4, styles.flex1]}>
                  Coverage Amount
                </Text>
                <Text style={[styles.flex2]}>
                  <Text style={[styles.currencySymbol]}>Rs.</Text>
                  <Text style={styles.text3}>
                    {`${selectedPackage.benefits.AMR}`}
                  </Text>
                </Text>
              </View>
            </View>
          )}
          {selectedPackage.benefits.IH && (
            <View>
              <Text style={[styles.text1]}>In-Hospital-Accident (IH-A)</Text>
              <View style={[styles.row]}>
                <Text style={[styles.text4, styles.flex1]}>
                  Coverage Amount
                </Text>
                <Text style={[styles.flex2]}>
                  <Text style={[styles.currencySymbol]}>Rs.</Text>
                  <Text style={styles.text3}>
                    {`${selectedPackage.benefits.IH}`}
                  </Text>
                </Text>
              </View>
            </View>
          )}
        </View>
        <View style={[styles.packageContainer]}>
          {data.riderAWI ||
            (data.riderASIH && (
              <Text style={[styles.text5, { paddingBottom: 15 }]}>
                Benefit Riders(s)
              </Text>
            ))}
          {data.riderAWI && (
            <TextInfoCard2
              title={"Accidental Weekly Income (AWI)"}
              description={
                "Other injuries may prevent you from going to work. We recognize this and will replace part of this loss income with a cash compensation for your temporary disability"
              }
              subtitle={"Coverage Amount"}
              lines={6}
              cta={null}
              subDesc={`Rs.${selectedPackage.riderVal}`}
            />
          )}
          {data.riderASIH && (
            <TextInfoCard2
              title="Accident & Sickness In-Hospital Surgical Expenses (A & S In-Hospital Surgical Expenses)"
              description={
                "Some Injuries & Sickness at Hospital requires surgical procedure. This benefit provides cash compensation for surgical exprenses as per surgical schedule."
              }
              lines={6}
              subtitle={"Coverage Amount"}
              subDesc={`Rs.${selectedPackage.riderVal}`}
              cta={null}
            />
          )}
        </View>
        <View style={[styles.buttonContainer]}>
          <MetLifeButton
            isFullWidth
            variant="primary"
            testId="subumitBtn"
            accessibilityLabel="subumitBtn"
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
  container: {
    height: "100%",
  },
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
    paddingVertical: 5,
    alignItems: "baseline",
  },
  topLine: {
    borderTopColor: COLORS.gray,
    borderTopWidth: 1,
    marginBottom: 5,
  },
  flex1: {
    flex: 1,
  },
  flex2: {
    flex: 2,
  },
  text1: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.labels,
    color: COLORS.darkestgray,
  },
  text2: {
    fontFamily: assets.fontFamily.MetLifeCircular.Medium,
    fontSize: assets.fontSizes.h2,
    color: COLORS.darkestgray,
    paddingBottom: 10,
  },
  text3: {
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    fontSize: assets.fontSizes.body,
    color: COLORS.darkestgray,
  },
  text4: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.labels,
    color: COLORS.darkgray,
  },
  text5: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h3,
    color: COLORS.darkestgray,
    paddingBottom: 5,
  },
  selectedPlan: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.body,
    color: COLORS.darkestgray,
  },
  planText: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h2,
    color: COLORS.darkestgray,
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
    padding: 17,
  },
  packageContainer: {
    padding: 20,
  },
  buttonContainer: {
    padding: 20,
    backgroundColor: COLORS.white,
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
  titleRow: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  titleText: {
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.body,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
  },
  subTitle: {
    marginTop: 10,
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.secondary,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: assets.fontFamily.NotoSans.Regular,
    marginBottom: 10,
  },
  titleIcon: {
    width: 32,
    height: 32,
  },
  descText: {
    paddingTop: 10,
    color: COLORS.darkestgray,
    fontSize: 14,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: "MetLife Circular",
  },
  remarkText: {
    color: COLORS.darkgray,
    fontSize: 12,
    fontFamily: "Noto Sans",
    textAlign: "left",
    paddingTop: 5,
  },
  packageCardContainer: {
    padding: 10,
  },
  currencySymbol: {
    color: COLORS.darkestgray,
    fontFamily: fontFamily.NotoSans.Regular,
    letterSpacing: -0.16,
    lineHeight: 23,
    textAlign: "left",
    fontSizes: fontSizes.body,
  },
});
