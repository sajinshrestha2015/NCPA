import React, { useEffect, useState, useContext } from "react";
import { View, ScrollView, Modal, TouchableOpacity, Text } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { WebView } from "react-native-webview";

import { EntryCard } from "@metlife-one/entrycard";
import { ServiceTitleText } from "@metlife-one/servicetitletext";
import { HeaderInnerPage } from "@metlife-one/header";
import * as assets from "@metlife-one/assets";
import { PoweredByText } from "@metlife-one/poweredbytext";
import * as AmbulanceServices from "@metlife-one/ambulanceservices";
import { Login } from "@metlife-one/login";
import { useAuth } from "@metlife-apac/react-hooks";
import AsyncStorage from "@react-native-async-storage/async-storage";
import moment from "moment";
import { CustomModal } from "@metlife-one/custommodal";
import { DropedBelowN5Content } from "../../../../../features/PreLogin/src/screens/BinahModalContent/DropedBelowN5Content";
import { DropedToN1Content } from "../../../../../features/PreLogin/src/screens/BinahModalContent/DropedToN1Content";
import { LicenseExtendedContent } from "../../../../../features/PreLogin/src/screens/BinahModalContent/LicenseExtendedContent";

import { DashboardCard, RightImageCard } from "../../components";

import { Context } from "../../options/context";
import { myTypes } from "../../options/adaptor";

import {
  Ambulance,
  Globe,
  Group37616,
  Heart8,
  HomeTesting,
  Medic,
  MemberCard,
  Phone,
  Pill,
  Push,
} from "../../../assets/icons";
import { HealthRiskAssessment } from "../../../assets/images";
import { style } from "./Dashboard.styles";
import { primaryLightColor } from "@metlife-one/assets";
import { isEmpty } from "lodash";
import { AllActions } from "@metlife-apac/react-context-actions";
import { createRequestTypes } from "@metlife-apac/react-api";
import { RegisterUnlockPopup } from "@metlife-one/registerunlockpopup";
import { Registration } from "@metlife-one/registration";

const Dashboard = ({ navigation }) => {
  const store = useSelector((state) => {
    return {
      dashboard: state.dashboard,
      dataVersion: state.dataVersion,
      ambulanceServices: state.ambulanceServices,
      homeTesting: state.homeTesting,
    };
  });
  const isFirstTimeAccess = store?.dashboard?.isFirstTimeAccess || false;

  const { getRegionLists } = useContext(Context);
  const { getAmbulanceLists } = useContext(AmbulanceServices.Context);

  const { profile, isLoggedIn } = useAuth();

  const actions = useDispatch();

  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [displayContent, setDisplayContent] = useState("");

  const [showRegisterModal, setShowRegisterModal] = useState(false);

  const isEmptyObject = (obj) => {
    if (
      typeof obj === "object" &&
      obj != null &&
      Object.keys(obj).length !== 0
    ) {
      return false;
    } else {
      return true;
    }
  };

  const handleHomeRiskAssesmentClick = async () => {
    __DEV__ && console.log("get storage data");
    try {
      const prevProfileData = await AsyncStorage.getItem("@PrevProfile");
      const proValue = JSON.parse(prevProfileData);
      const value = await AsyncStorage.getItem("@BinahResult");
      const lastScanDate = await AsyncStorage.getItem("@LastScanDate");
      let popup = false;
      if (proValue) {
        __DEV__ && console.log("have pre pro", proValue);
        if (proValue.userName === profile?.userName) {
          __DEV__ && console.log("username matach");
          if (
            proValue.userType === "N5" &&
            (profile?.userType === "N2" ||
              profile?.userType === "N3" ||
              profile?.userType === "N4")
          ) {
            __DEV__ && console.log("drop below N5");
            setDisplayContent("DropedBelowN5");
            setShowModal(true);
            AsyncStorage.setItem("@PrevProfile", JSON.stringify(profile));
            popup = true;
          } else if (
            proValue?.userType === "N5" &&
            profile?.userType === "N1"
          ) {
            __DEV__ && console.log("drop to N1");
            setDisplayContent("DropedToN1");
            setShowModal(true);
            popup = true;
            AsyncStorage.setItem("@PrevProfile", JSON.stringify(profile));
          }
          if (profile?.hraDetails?.licenseExpiryDate) {
            if (
              moment(proValue.hraDetails?.licenseExpiryDate) <
              moment(profile?.hraDetails?.licenseExpiryDate)
            ) {
              __DEV__ && console.log("license extended");
              setDisplayContent("LicenseExtendedContent");
              setShowModal(true);
              popup = true;
            }
          }
        } else {
          if (!isEmptyObject(profile)) {
            AsyncStorage.setItem("@PrevProfile", JSON.stringify(profile));
          }
        }
      } else {
        if (!isEmptyObject(profile)) {
          AsyncStorage.setItem("@PrevProfile", JSON.stringify(profile));
        }
      }
      if (!popup) {
        if (profile?.hraDetails?.licenseStatus == "A") {
          if (value) {
            navigation.navigate("ScanResult", {
              results: JSON.parse(value),
              isScan: false,
              lastScanDate: lastScanDate,
            });
          } else {
            __DEV__ && console.log("1st time scan", value);
            navigation.navigate("BinahStepOne");
          }
        } else {
          navigation.navigate("BinahLanding");
        }
        if (!isEmptyObject(profile)) {
          AsyncStorage.setItem("@PrevProfile", JSON.stringify(profile));
        }
      }
    } catch (error) {
      console.error(error);
    }
  };
  const handleHomeTestingClick = () => {
    navigation.navigate("HomeTestingStack");
  };

  const handleLearnMorePress = () => {
    navigation.navigate("Health360Details", { page: 0 });
  };

  const handleHomeMedicineDeliveryPress = async () => {
    navigation.navigate("HomeMedicineDelivery");
  };

  const closeHandler = () => {
    actions({ type: "NUDGE_FLAG_DISABLED", payload: {} });
  };
  console.log(store?.homeTesting?.nudgeFlag, "nudgeflag");
  return (
    <>
      <HeaderInnerPage
        showLoginButton={true}
        title="360Health"
        showBackButton={false}
        showCloseButton={false}
      />

      {/* <CustomHeader defaultNav={true} title="360Health" isProgressBar={false} /> */}
      <ScrollView contentContainerStyle={style.container}>
        <DashboardCard onLearnMorePress={handleLearnMorePress} />
        <ServiceTitleText
          contentContainerStyle={style.marginTop25}
          backgroundColor={[assets.secondaryPurplishColor]}
          text="Prevention"
        />

        <EntryCard
          testID={"entry-card-style.marginTop1"}
          accessibilityLabel={"entry-card-style.marginTop1"}
          showImg={true}
          customContainerStyle={style.marginTop15}
          cardTitle={"Health Risk Assessment"}
          image={Group37616}
          description={"Monitor your health on your smartphone."}
          onCustomEntryCardPress={handleHomeRiskAssesmentClick}
          lock={!(profile?.hraDetails?.licenseStatus === "A")}
        />

        <EntryCard
          testID={"entry-card-Healthy Push Reminder"}
          accessibilityLabel={"entry-card-Healthy Push Reminder"}
          customContainerStyle={style.marginTop15}
          cardTitle={"Healthy Push Reminder"}
          icon={Push}
          description={
            "Get reminded to take action to stay active during the day!"
          }
          lock={isEmpty(profile)}
          onCustomEntryCardPress={() => {
            navigation.navigate("HealthyPushReminder");
          }}
        />
        <ServiceTitleText
          contentContainerStyle={style.marginTop25}
          backgroundColor={[assets.primaryColor]}
          text="Early Diagnosis"
        />

        <EntryCard
          testID={"entry-card-At-home Medical Test"}
          accessibilityLabel={"entry-card-At-home Medical Test"}
          customContainerStyle={style.marginTop15}
          cardTitle={"At-home Medical Test"}
          icon={HomeTesting}
          description={
            "Skip the travel and find out your current health status at home."
          }
          onCustomEntryCardPress={handleHomeTestingClick}
        />

        {/* <EntryCard
          customContainerStyle={style.marginTop15}
          cardTitle={"At-home Medical Test"}
          icon={HomeTesting}
          description={
            "Skip the travel and find out your current health status at home."
          }
          onCustomEntryCardPress={handleHomeTestingClick}
        /> */}

        <ServiceTitleText
          contentContainerStyle={style.marginTop25}
          backgroundColor={[assets.primaryDarkColor]}
          text="Access to Treatments "
        />

        <EntryCard
          testID={"entry-card-Ambulance Service"}
          accessibilityLabel={"entry-card-Ambulance Service"}
          customContainerStyle={style.marginTop15}
          cardTitle={"Ambulance Service"}
          icon={Ambulance}
          description={"Call for an ambulance nearest to you."}
          onCustomEntryCardPress={() =>
            navigation.navigate("AmbulanceServices")
          }
        />

        <EntryCard
          testID={"entry-card-Visit A Doctor"}
          accessibilityLabel={"entry-card-Visit A Doctor"}
          customContainerStyle={style.marginTop15}
          cardTitle={"Visit A Doctor"}
          icon={Medic}
          description={
            "Book an in-office visit to the doctor from MetLife’s network."
          }
          onCustomEntryCardPress={() => {
            navigation.navigate("PhysicalDoctor");
          }}
        />
        <EntryCard
          testID={"entry-card-General Doctor Tele-Consultation"}
          accessibilityLabel={"entry-card-General Doctor Tele-Consultation"}
          customContainerStyle={style.marginTop15}
          cardTitle={"General Doctor Tele-Consultation"}
          icon={Phone}
          description={
            "Speak to a general physician from home and assess your overall health and its condition."
          }
          onCustomEntryCardPress={() => {
            navigation.navigate("TeleDoctorStack");
          }}
          lock={
            !(
              profile?.healthSubscriptionLevel?.toUpperCase() == "STANDARD" ||
              profile?.healthSubscriptionLevel?.toUpperCase() == "PREMIUM" ||
              profile?.healthSubscriptionLevel?.toUpperCase() == "DIAMOND" ||
              profile?.healthSubscriptionLevel?.toUpperCase() == "PREMIUM_PLUS"
            )
          }
        />

        <EntryCard
          testID={"entry-card-Doctors Across Borders"}
          accessibilityLabel={"entry-card-Doctors Across Borders"}
          customContainerStyle={style.marginTop15}
          cardTitle={"Doctors Across Borders"}
          icon={Globe}
          description={
            "Get a virtual consultation from overseas doctors across MetLife’s network."
          }
          onCustomEntryCardPress={() => {
            navigation.navigate("InternationalDoctorAccess");
          }}
          lock={
            !(
              profile?.healthSubscriptionLevel?.toUpperCase() == "PREMIUM" ||
              profile?.healthSubscriptionLevel?.toUpperCase() == "DIAMOND" ||
              profile?.healthSubscriptionLevel?.toUpperCase() == "PREMIUM_PLUS"
            )
          }
        />

        <EntryCard
          testID={"entry-card-Specialist Clinic Online"}
          accessibilityLabel={"entry-card-Specialist Clinic Online"}
          customContainerStyle={style.marginTop15}
          cardTitle={"Specialist Clinic Online"}
          icon={Heart8}
          description={
            "Consult a locally-licensed specialist doctor from home."
          }
          onCustomEntryCardPress={() => {
            navigation.navigate("VirtualDoctor");
          }}
          lock={
            !(
              profile?.healthSubscriptionLevel == "PREMIUM" ||
              profile?.healthSubscriptionLevel == "DIAMOND" ||
              profile?.healthSubscriptionLevel == "PREMIUM_PLUS"
            )
          }
        />

        <ServiceTitleText
          contentContainerStyle={style.marginTop25}
          backgroundColor={assets.primaryLightColor}
          text="Ongoing Care"
        />

        {/* Testing Oauth code for home delivery
        <Modal visible={showModal} transparent>
          <View style={{ flex: 1 }}>
            <TouchableOpacity
              style={{ flex: 1 }}
              onPress={() => setShowModal(false)}
            >
              <Text>Close</Text>
            </TouchableOpacity>
            <WebView
              source={{ uri: "https://check.offerkcha.com" }}
              injectedJavaScript={`
                    document.cookie = '${cookie}';
                `}
            />
          </View>
        </Modal> */}

        <EntryCard
          testID={"entry-card-Home Medicine Delivery"}
          accessibilityLabel={"entry-card-Home Medicine Delivery"}
          customContainerStyle={style.marginTop15}
          cardTitle={"Home Medicine Delivery"}
          icon={Pill}
          description={"Have your medication delivered to your doorstep."}
          onCustomEntryCardPress={handleHomeMedicineDeliveryPress}
          lock={isEmpty(profile)}
        />

        <ServiceTitleText
          contentContainerStyle={style.marginTop25}
          backgroundColor={assets.secondaryTealishColor}
          text="Financial Support"
        />

        <EntryCard
          testID={"entry-card-My Life Card"}
          accessibilityLabel={"entry-card-My Life Card"}
          customContainerStyle={style.marginTop15}
          cardTitle={"My Life Card"}
          icon={MemberCard}
          description={
            "Exclusive discounts at a wide range of hospitals, clinics and diagnostic centres."
          }
          onCustomEntryCardPress={() => {
            navigation.navigate("MyLifeCardEntry");
          }}
          lock={
            !(
              profile?.healthSubscriptionLevel?.toUpperCase() == "STANDARD" ||
              profile?.healthSubscriptionLevel?.toUpperCase() == "PREMIUM" ||
              profile?.healthSubscriptionLevel?.toUpperCase() == "DIAMOND" ||
              profile?.healthSubscriptionLevel?.toUpperCase() == "PREMIUM_PLUS"
            )
          }
        />

        <View style={style.marginTop15}>
          <PoweredByText />
        </View>
      </ScrollView>

      <Login
        onPressRegisterNow={() => {
          setShowLoginModal(false);
          setTimeout(() => {
            setShowRegisterModal(true);
          }, 500);
        }}
        onChildClose={() => setShowLoginModal(false)}
        isVisible={showLoginModal}
        onPressClose={() => setShowLoginModal(false)}
        onPressBackdrop={() => setShowLoginModal(false)}
        onLoginSuccessful={() => setShowLoginModal(false)}
      />
      <Registration
        isVisible={showRegisterModal}
        onPressClose={() => setShowRegisterModal(false)}
        onPressBackdrop={() => setShowRegisterModal(false)}
        onChildClose={() => setShowRegisterModal(false)}
        onPressLogin={() => {
          setShowRegisterModal(false);
          setTimeout(() => {
            setShowLoginModal(true);
          }, 500);
        }}
        onPressRegister={() => {
          setShowRegisterModal(false);
          setTimeout(() => {
            setShowRegisterModal(true);
          }, 500);
        }}
      />
      <CustomModal
        showModal={showModal}
        clickHandler={setShowModal}
        modalTitle={""}
        type="lockedScreen"
      >
        {displayContent == "DropedBelowN5" && (
          <DropedBelowN5Content onCallAgentClick={() => setShowModal(false)} />
        )}
        {displayContent == "DropedToN1" && <DropedToN1Content />}
        {displayContent == "LicenseExtendedContent" && (
          <LicenseExtendedContent
            onClickAcknowledge={() => setShowModal(false)}
            expiryDate={profile?.hraDetails?.licenseExpiryDate}
          />
        )}
      </CustomModal>
      <RegisterUnlockPopup
        onPrimaryButtonPress={() => {
          closeHandler();
          setTimeout(() => {
            setShowRegisterModal(true);
          }, 500);
        }}
        onSecondaryButtonPress={() => {
          closeHandler();
          handleLearnMorePress();
        }}
        showModal={store?.homeTesting?.nudgeFlag}
        closeHandler={closeHandler}
        backHandler={closeHandler}
      />
    </>
  );
};

export default Dashboard;
