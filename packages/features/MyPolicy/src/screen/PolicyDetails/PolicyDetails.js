import React, { useState, useRef } from "react";
import { Text, View, ScrollView, SafeAreaView, Dimensions } from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";
import { Shortcut } from "@metlife-one/shortcut";
import {
  Payment,
  Claim,
  AutoPayment,
  Document,
  MoneyRs,
} from "../../../assets";
import { COLORS } from "@metlife-one/colors";
import { Accordian } from "@metlife-one/accordian";
import { Overview } from "./Overview/Overview";
import { PremiumPayment } from "./PremiumPayment/PremiumPayment";
import { CoverageBenefitsDetails } from "./CoverageBenefitsDetails/CoverageBenefitsDetails";
import { BeneficiaryDetails } from "./BeneficiaryDetails/BeneficiaryDetails";
import { MyAgent } from "./MyAgent/MyAgent";
import LinearGradient from "react-native-linear-gradient";
import styles from "./PolicyDetails.style";
import { useModal } from "@metlife-apac/react-hooks";
import { ModalWithWebview } from "@metlife-one/modalwithwebview";

const PolicyDetails = ({ navigation, route }) => {
  const { item, userID } = route.params ?? {};
  const gradientColor = [COLORS.white, "#F0F0F0"];
  const isPayAllow =
    item?.status === "ACTIVE" && item?.overview?.paymentMethod !== "SI";

  const { toggle, isShowing } = useModal();

  const [position, setPosition] = useState();

  const height = Dimensions.get("window").height;

  const link = "https://epay.metlife.com.np/";

  const refScrollView = useRef(null);
  const scrollToPosition = (pos) => {
    switch (pos) {
      case "top":
        return refScrollView.current?.scrollTo({
          x: 0,
          y: height * 0.2,
          animated: true,
        });
      case "bottom":
        return refScrollView.current?.scrollToEnd({ animated: true });
      default:
        return refScrollView.current?.scrollTo({
          x: 0,
          y: height * 0.2,
          animated: true,
        });
    }
  };
  return (
    <>
      <HeaderInnerPage
        title="Policy Details"
        onPressBack={() => navigation.goBack()}
        showCloseButton={false}
      />
      <ScrollView
        ref={refScrollView}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "flex-start",
          flexDirection: "column",
        }}
        onContentSizeChange={() => {
          scrollToPosition(position);
        }}
      >
        <View style={[styles.headerContainer]}>
          <View style={[styles.policyListContainer]}>
            <Text style={[styles.numOfPolicies]}>{item?.productType}</Text>
          </View>
          <View style={[styles.policyNumContainer]}>
            <Text style={[styles.label]}>{`Policy \nNumber`}</Text>
            <Text style={[styles.value]}>{item?.policyNum}</Text>
          </View>
          <View style={[styles.iconRow]}>
            <Shortcut
              style={[styles.icon]}
              title="Premium Payment"
              source={MoneyRs}
              onPress={toggle}
            />
            <Shortcut
              style={[styles.icon]}
              title={`Payment History`}
              source={Document}
              onPress={() => {
                navigation.navigate("PaymentHistory", {
                  policyNum: item?.policyNum,
                });
              }}
            />
            <Shortcut
              style={[styles.icon]}
              title={`Contact Agent`}
              source={Payment}
              onPress={() => {
                navigation.navigate("ContactAnAgent");
              }}
            />
          </View>
        </View>
        <Accordian
          title="Overview"
          show={false}
          onPress={() => {
            setPosition("top");
          }}
        >
          <Overview
            overviewData={item?.overview}
            productType={item?.productType}
          />
          <LinearGradient
            colors={gradientColor}
            style={styles.linearGradient}
          ></LinearGradient>
        </Accordian>
        <Accordian
          title="Premium Payment"
          show={false}
          onPress={() => {
            setPosition("bottom");
          }}
        >
          <PremiumPayment
            navigation={navigation}
            paymentData={item?.premium}
            userID={userID}
            policyNum={item?.policyNum}
            isPaymentAllow={isPayAllow}
          />
          <LinearGradient
            colors={gradientColor}
            style={styles.linearGradient}
          ></LinearGradient>
        </Accordian>
        <Accordian
          title="Coverage/Benefits Details"
          show={false}
          onPress={() => {
            setPosition("bottom");
          }}
        >
          <CoverageBenefitsDetails
            coverageData={item?.coverages}
            productType={item?.productType}
          />
          <LinearGradient
            colors={gradientColor}
            style={styles.linearGradient}
          ></LinearGradient>
        </Accordian>
        <Accordian
          title="Beneficiary Details"
          show={false}
          onPress={() => {
            setPosition("bottom");
          }}
        >
          <BeneficiaryDetails beneficiaryData={item?.beneficiaries} />
          <LinearGradient
            colors={gradientColor}
            style={styles.linearGradient}
          ></LinearGradient>
        </Accordian>
        <Accordian
          title="My Agent"
          show={false}
          onPress={() => {
            setPosition("bottom");
          }}
        >
          <MyAgent myAgentData={item?.agent} />
          <LinearGradient
            colors={gradientColor}
            style={styles.linearGradient}
          ></LinearGradient>
        </Accordian>
      </ScrollView>
      <ModalWithWebview
        isVisible={isShowing}
        title={null}
        hyperlink={link}
        onPressClose={toggle}
        onPressBackdrop={toggle}
      />
    </>
  );
};

export { PolicyDetails };
