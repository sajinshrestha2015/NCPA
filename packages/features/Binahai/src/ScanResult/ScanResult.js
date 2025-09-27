import React, { useState, useEffect, useContext, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  BackHandler,
  Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { HeaderInnerPage } from "@metlife-one/header";
import { CardHealthInfo } from "@metlife-one/cards";
import { useAuth } from "@metlife-apac/react-hooks";
import { BinahWidget } from "../../components/BinahWidget";
import {
  info,
  whiteinfo,
  bigalert,
  heart,
  breath,
  pulse,
  stress,
  blood,
  oxygen,
} from "../assets";
import { StackActions } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";
import { MetLifeButton } from "@metlife-one/button";
import { CustomModal } from "@metlife-one/custommodal";
import { GeneralInfoContent } from "./GeneralInfoContent";
import { WellnessnfoContent } from "./WellnessInfoContent";
import { HeartRateInfoContent } from "./HeartRateInfoContent";
import { BreathRateInfoContent } from "./BreathRateInfoContent";
import { PRQInfoContent } from "./PRQInfoContent";
import { BloodPressureInfoContent } from "./BloodPressureInfoContent";
import { OxygenInfoContent } from "./OxygenInfoContent";
import { StressLevelInfoContent } from "./StressLevelInfoContent";
import { HRALicenseContent } from "./HRALicenseContent";
import { COLORS } from "@metlife-one/colors";
import moment from "moment";
import { useIsFocused } from "@react-navigation/native";
import styles from "./ScanResult.style";
import { xdmEdgeSendEvent } from "../../../../commons/helper";
import { useSelector } from "react-redux";
import {
  opinatConstants,
  opinatDecode,
} from "@metlife-one/healthypushreminder/src/screens/HealthyPushReminderList/opinat";
import OpinatWebview from "@metlife-one/opinatwebview";

export const ScanResult = ({ route, navigation }) => {
  const { results, isScan, type, lastScanDate } = route.params;
  const isFocused = useIsFocused();
  const [lastScanDt, setLastScanDt] = useState();
  const [openOpinatModal, setOpenOpinatModal] = useState(false);
  const [wellnessColor, setWellnessColor] = useState([
    COLORS.berry,
    COLORS.berry,
  ]);
  const [heartRateColor, setHeartRateColor] = useState([
    COLORS.berry,
    COLORS.berry,
  ]);
  const [breathingRateColor, setBreathingRateColor] = useState([
    COLORS.berry,
    COLORS.berry,
  ]);
  const [pulseRateColor, setPulseRateColor] = useState([
    COLORS.berry,
    COLORS.berry,
  ]);
  const [bloodPressureColor, setBloodPressureColor] = useState([
    COLORS.berry,
    COLORS.berry,
  ]);
  const [oxygenSaturationColor, setOxygenSaturationColor] = useState([
    COLORS.berry,
    COLORS.berry,
  ]);
  const [stressLevelColor, setStressLevelColor] = useState([
    "#A4CE4E",
    "#A4CE4E",
  ]);
  const [stressLevelValue, setStressLevelValue] = useState("Normal");
  const { profile } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [infoModalTitle, setInfoModalTitle] = useState("");

  useEffect(() => {
    if (isFocused) {
      init();
    }
  }, [isFocused, init]);

  // android back button pressed
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      handleBackPress
    );

    return () => {
      backHandler.remove();
    };
  }, []);

  const init = useCallback(async () => {
    if (isScan) {
      xdmEdgeSendEvent({
        eventType: "views", //views
        currentPage: "scan results/health risk assessment/np one",
        previousPage: "home/np one",
        profile: profile,
      });
    } else {
      xdmEdgeSendEvent({
        eventType: "views", //views
        currentPage: "home/health risk assessment/np one",
        previousPage: "home/np one",
        profile: profile,
      });
    }
    setColor(results);
    await AsyncStorage.setItem("@BinahResult", JSON.stringify(results));

    if (lastScanDate) {
      setLastScanDt(
        moment.utc(lastScanDate).local().format("DD MMMM, YYYY, LT")
      );
      await AsyncStorage.setItem(
        "@LastScanDate",
        lastScanDate?._z ? lastScanDate?._z : lastScanDate
      );
    } else {
      const lastScanDt1 = await AsyncStorage.getItem("@LastScanDate");
      setLastScanDt(
        moment.utc(lastScanDt1).local().format("DD MMMM, YYYY, LT")
      );
    }
  }, [lastScanDate]);

  const handleBackPress = () => {
    // Handle the back button press event
    navigation.dispatch(StackActions.popToTop());
    return true;
  };

  const setColor = (results) => {
    //wellness
    if (Number(results?.wellnessIndex?.value) < 4) {
      setWellnessColor([COLORS.berry, COLORS.berry]);
    } else if (Number(results?.wellnessIndex?.value) > 7) {
      setWellnessColor(["#00AFA0", "#00AFA0"]);
    } else {
      setWellnessColor(["#FFC600", "#FFC600"]);
    }

    //heart rate
    if (results?.heartRate?.value > 100 || results?.heartRate?.value < 61) {
      setHeartRateColor([COLORS.berry, COLORS.berry]);
    } else {
      setHeartRateColor(["#00AFA0", "#00AFA0"]);
    }

    //breath rate
    if (
      results?.breathingRate?.value > 20 ||
      results?.breathingRate?.value < 12
    ) {
      setBreathingRateColor([COLORS.berry, COLORS.berry]);
    } else {
      setBreathingRateColor(["#00AFA0", "#00AFA0"]);
    }

    //PRQ
    if (
      results?.heartRate?.value / results?.breathingRate?.value > 5 ||
      results?.heartRate?.value / results?.breathingRate?.value < 4
    ) {
      setPulseRateColor([COLORS.berry, COLORS.berry]);
    } else {
      setPulseRateColor(["#00AFA0", "#00AFA0"]);
    }

    //blood pressure
    if (results?.bloodPressure?.value?.systolic > 129) {
      setBloodPressureColor([COLORS.berry, COLORS.berry]);
    } else if (results?.bloodPressure?.value?.systolic < 100) {
      setBloodPressureColor([COLORS.berry, COLORS.berry]);
    } else {
      setBloodPressureColor(["#00AFA0", "#00AFA0"]);
    }

    //spo2
    if (results?.oxygenSaturation?.value < 91) {
      setOxygenSaturationColor([COLORS.berry, COLORS.berry]);
    } else if (results?.oxygenSaturation?.value > 94) {
      setOxygenSaturationColor(["#00AFA0", "#00AFA0"]);
    } else {
      setOxygenSaturationColor(["#FFC600", "#FFC600"]);
    }

    //stress leavel
    if (Number(results?.stressLevel?.value) === 5) {
      setStressLevelColor([COLORS.berry, COLORS.berry]);
      setStressLevelValue("Very High");
    } else if (Number(results?.stressLevel?.value) === 4) {
      setStressLevelColor(["#FF7F00", "#FF7F00"]);
      setStressLevelValue("High");
    } else if (Number(results?.stressLevel?.value) === 3) {
      setStressLevelColor(["#FFC600", "#FFC600"]);
      setStressLevelValue("Mild");
    } else if (Number(results?.stressLevel?.value) === 2) {
      setStressLevelColor(["#A4CE4E", "#A4CE4E"]);
      setStressLevelValue("Normal");
    } else if (Number(results?.stressLevel?.value) === 1) {
      setStressLevelColor(["#00AFA0", "#00AFA0"]);
      setStressLevelValue("Low");
    }
  };

  const onClickBack = () => {
    if (type) {
      // came from BinahCamera
      // navigation.navigate("BinahStepThree", { type: type });
      navigation.dispatch(StackActions.popToTop());
    } else {
      opinatDecode({
        campaignName: opinatConstants.health_risk_assement,
        subscriberId: profile?.vasHealthSubscriberId,
        success: (response) => {
          console.log(response, "response");

          setOpenOpinatModal(true);
        },
        failure: () => {
          navigation.goBack();
        },
      });
      // came from 360H
      // navigation.goBack();
    }
  };

  const setInfoContent = (infoTitle) => {
    setShowModal(true);
    switch (infoTitle) {
      case "HealthRiskAssessment":
        setInfoModalTitle("Health Risk Assessment");
        break;
      case "WellnessScore":
        setInfoModalTitle("Wellness Score");
        break;
      case "HeartRate":
        setInfoModalTitle("Heart Rate");
        break;
      case "BreathingRate":
        setInfoModalTitle("Breathing Rate");
        break;
      case "PRQ":
        setInfoModalTitle("Pulse-Respiration Quotient (PRQ)");
        break;
      case "BloodPressure":
        setInfoModalTitle("Blood Pressure");
        break;
      case "OxygenSaturation":
        setInfoModalTitle("Oxygen Saturation");
        break;
      case "StressLevel":
        setInfoModalTitle("Stress Level");
        break;
      case "HealthRiskAssessmentLicense":
        setInfoModalTitle("Health Risk Assessment License");
        break;
    }
  };
  const store = useSelector((state) => {
    return { dataVersion: state.dataVersion };
  });
  const expiryDate = store?.dataVersion?.response?.data?.offer?.binah
    ?.offerActive
    ? moment(store?.dataVersion?.response?.data?.offer?.binah?.endDate)
    : moment(profile?.hraDetails?.licenseExpiryDate);
  return (
    <>
      <HeaderInnerPage
        title="Health Risk Assessment"
        onPressBack={() => onClickBack()}
        showCloseButton={true}
        onPressClose={() => setInfoContent("HealthRiskAssessment")}
        closeIcon={whiteinfo}
      />
      <ScrollView style={styles.container}>
        <View style={[styles.topSectionContainer]}>
          <View style={[styles.expiryRow]}>
            <Text style={[styles.expiryText]}>
              Expiry: {expiryDate.format("DD MMMM, YYYY")}
            </Text>
            <Text
              onPress={() => setInfoContent("HealthRiskAssessmentLicense")}
              style={[styles.learnMoreText]}
            >
              Learn More
            </Text>
          </View>
          <View style={[styles.alertContainer]}>
            <Image style={[styles.alertIcon]} source={bigalert} />
            <View style={[styles.alertTextContainer]}>
              <Text style={[styles.alertText]}>
                Health Risk Assessment is <Text style={[styles.bold]}>NOT</Text>{" "}
                a medical or diagnostic feature.
              </Text>
            </View>
          </View>
        </View>
        <View style={[styles.bodyContainer]}>
          <View>
            <Text style={[styles.lastScanText]}>
              Last Scan Date: {lastScanDt}
            </Text>
            <View style={[styles.healthAttentionContainer]}>
              <View style={[styles.flexRow]}>
                <Image style={[styles.alertIcon]} source={bigalert} />
                <View>
                  <Text style={[styles.attentionText]}>
                    Your health needs closer attention. Our medical support
                    services may help.
                  </Text>
                  <Text
                    onPress={() => navigation.navigate("360Health")}
                    style={[styles.findOutMoreText]}
                  >
                    Find Out More
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <View style={[styles.wellnessContainer]}>
            <View style={[styles.wellnessrow]}>
              <Text style={[styles.wellnessText]}>Overall Wellness</Text>
              <TouchableOpacity
                onPress={() => {
                  setInfoContent("WellnessScore");
                }}
              >
                <Image
                  source={info}
                  style={{
                    width: 20,
                    height: 20,
                    marginStart: 5,
                    marginTop: 2,
                  }}
                ></Image>
              </TouchableOpacity>
            </View>
            <View style={[styles.pointRow]}>
              <LinearGradient
                colors={wellnessColor}
                style={styles.linearGradient}
              ></LinearGradient>
              <View style={[styles.pointContainer]}>
                <View style={[styles.pointTextRow]}>
                  <Text style={[styles.pointValueText]}>
                    {results?.wellnessIndex?.value}
                  </Text>
                  <Text style={[styles.totalPointText]}> / 10</Text>
                </View>
                <Text style={[styles.scanResultPointText]}>points</Text>
              </View>
            </View>
            <View style={[styles.divider]} />
            <View style={[styles.bottomContainer]}>
              <View style={[styles.scanYourTextContainer]}>
                <Text style={[styles.scanYourHealthText]}>
                  Scan your health and wellness status daily.
                </Text>
              </View>
              <View style={[styles.scanBtnContainer]}>
                <MetLifeButton
                  style={{ width: 114, height: 40 }}
                  variant="secondary"
                  text="Scan Now"
                  onPress={() => {
                    xdmEdgeSendEvent({
                      eventType: "interactions", //views
                      cta: "Scan Now",
                      type: "other",
                      currentPage: "home/health risk assessment/np one",
                      previousPage:
                        "scanning in progress/health risk assessment/np one",
                      profile: profile,
                    });
                    navigation.navigate("BinahStepTwo");
                  }}
                />
              </View>
            </View>
          </View>
          <View style={[styles.vitalSignsContainer]}>
            <Text style={[styles.vitalSignsText]}>Vital Signs</Text>
            <CardHealthInfo
              title="Heart Rate"
              value={
                results?.heartRate?.value ? results?.heartRate?.value : "-"
              }
              unit="bpm"
              color={heartRateColor}
              icon={heart}
              onInfoPress={() => setInfoContent("HeartRate")}
            />
            <CardHealthInfo
              title="Breathing Rate"
              value={
                results?.breathingRate?.value
                  ? results?.breathingRate?.value
                  : "-"
              }
              color={breathingRateColor}
              unit="bpm"
              icon={breath}
              onInfoPress={() => setInfoContent("BreathingRate")}
            />
            <CardHealthInfo
              title="Pulse Respiratory Quotient"
              value={
                results?.heartRate?.value && results?.breathingRate?.value
                  ? Math.trunc(
                      results?.heartRate?.value / results?.breathingRate?.value
                    )
                  : "-"
              }
              color={pulseRateColor}
              unit=""
              icon={pulse}
              onInfoPress={() => setInfoContent("PRQ")}
            />
            {true && (
              <View>
                <Text style={[styles.vitalSignsText]}>Blood</Text>
                <CardHealthInfo
                  title="Blood Pressure"
                  color={bloodPressureColor}
                  systolic={results?.bloodPressure?.value?.systolic}
                  diastolic={results?.bloodPressure?.value?.diastolic}
                  unit="mmHG"
                  isBloodPressure={true}
                  icon={blood}
                  onInfoPress={() => setInfoContent("BloodPressure")}
                />
                <CardHealthInfo
                  title="Oxygen Saturation"
                  color={oxygenSaturationColor}
                  value={`${
                    results?.oxygenSaturation?.value
                      ? results?.oxygenSaturation?.value + "%"
                      : "-"
                  }`}
                  icon={oxygen}
                  onInfoPress={() => setInfoContent("OxygenSaturation")}
                />
              </View>
            )}
            <Text style={[styles.vitalSignsText]}>Stress</Text>
            <CardHealthInfo
              title="Stress Level"
              color={stressLevelColor}
              value={stressLevelValue}
              icon={stress}
              onInfoPress={() => setInfoContent("StressLevel")}
            />
          </View>
        </View>
        <View style={[styles.helpfulContainer]}>
          <Text style={[styles.vitalSignsText, styles.margin16]}>
            Helpful Resources
          </Text>
          <BinahWidget clickHandler={() => {}} navigation={navigation} />
        </View>
      </ScrollView>
      <CustomModal
        showModal={showModal}
        clickHandler={setShowModal}
        modalTitle={infoModalTitle}
        customLineStyle={
          infoModalTitle == "Health Risk Assessment License" ||
          infoModalTitle == "Health Risk Assessment"
            ? {}
            : { marginHorizontal: 0, marginBottom: 0 }
        }
      >
        {infoModalTitle == "Health Risk Assessment" && <GeneralInfoContent />}
        {infoModalTitle == "Wellness Score" && <WellnessnfoContent />}
        {infoModalTitle == "Heart Rate" && <HeartRateInfoContent />}
        {infoModalTitle == "Breathing Rate" && <BreathRateInfoContent />}
        {infoModalTitle == "Pulse-Respiration Quotient (PRQ)" && (
          <PRQInfoContent />
        )}
        {infoModalTitle == "Blood Pressure" && <BloodPressureInfoContent />}
        {infoModalTitle == "Oxygen Saturation" && <OxygenInfoContent />}
        {infoModalTitle == "Stress Level" && <StressLevelInfoContent />}
        {infoModalTitle == "Health Risk Assessment License" && (
          <HRALicenseContent />
        )}
      </CustomModal>
      <OpinatWebview
        onPressClose={() => {
          setOpenOpinatModal(false);
          navigation.goBack();
        }}
        visible={openOpinatModal}
        internal_code={profile?.vasHealthSubscriberId}
      />
    </>
  );
};
