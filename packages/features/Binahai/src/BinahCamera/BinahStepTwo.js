import React, { useState, useEffect, useContext, useCallback } from "react";
import { View, Text, Image, TouchableOpacity, Linking } from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";
import { CustomModal } from "@metlife-one/custommodal";
import { Modal } from "@metlife-one/modal";
import { GeneralInfoContent } from "../ScanResult/GeneralInfoContent";
import { HRALicenseContent } from "../ScanResult/HRALicenseContent";
import styles from "./Steps.style";
import { finger, face, info, whiteinfo } from "../assets";
import { cameraPermissionCheck } from "../shared/utils";
import { MetLifeButton } from "@metlife-one/button";
import { useAuth } from "@metlife-apac/react-hooks";
import moment from "moment";
import { xdmEdgeSendEvent } from "../../../../commons/helper";
import { useSelector } from "react-redux";
export const BinahStepTwo = ({ navigation }) => {
  const [showModal, setShowModal] = useState(false);
  const [showModal1, setShowModal1] = useState(false);
  const [showModalCamPermission, setShowModalCamPermission] = useState(false);
  const { profile } = useAuth();

  const openAppSetting = useCallback(async () => {
    // Open the custom settings if the app has one
    await Linking.openSettings();
  }, []);

  const checkCameraPermission = async (type) => {
    xdmEdgeSendEvent({
      eventType: "interactions", //views
      cta: type == "face" ? "Facial Scan" : "Finger Scan",
      type: "other",
      currentPage:
        "choose assessment method - welcome/health risk assessment/np one",
      previousPage: "welcome/health risk assessment/np one",
      profile: profile,
    });
    const camPermitted = await cameraPermissionCheck();
    if (camPermitted) {
      navigation.navigate("BinahStepThree", { type: type });
    } else {
      setShowModalCamPermission(true);
    }
  };

  useEffect(() => {
    xdmEdgeSendEvent({
      eventType: "views", //views
      currentPage:
        "choose assessment method - welcome/health risk assessment/np one",
      previousPage: "welcome/health risk assessment/np one",
      profile: profile,
    });
  }, [navigation]);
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
        onPressBack={() => navigation.goBack()}
        showCloseButton={true}
        onPressClose={() => setShowModal(true)}
        closeIcon={whiteinfo}
      />

      <View style={styles.containerTwo}>
        <View style={{ marginBottom: 20 }}>
          <View style={styles.messageTwoAView}>
            <Text style={styles.messageTwoA}>
              Expiry: {expiryDate.format("DD MMMM, YYYY")}
            </Text>
            <Text
              onPress={() => setShowModal1(true)}
              style={styles.messageTwoF}
            >
              Learn More
            </Text>
          </View>
          <View style={styles.messageTwoCView}>
            <Image
              style={{ width: 24, height: 24, marginRight: 10 }}
              source={info}
            ></Image>
            <View style={styles.messageTwoCContainer}>
              <Text style={[styles.messageTwoC,{color:"#707070"}]}>
                Health Risk Assessment is{" "}
                <Text style={{ fontWeight: "bold", color:"#707070" }}>NOT</Text> a medical or
                diagnostic feature.
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.messageTwoDView}>
          <View style={{ marginLeft: 16, marginRight: 16 }}>
            <Text style={styles.messageTwoB}>
              How would you like to do your health risk assessment?
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => {
              checkCameraPermission("face");
            }}
          >
            <View style={styles.messageTwoEView}>
              <Image source={face}></Image>
              <Text style={styles.messageTwoD}>Facial Scan</Text>
              <Text style={styles.messageTwoE}>
                Uses AI to analyze facial features to screen possible heart
                disease and accurately detect the subtle colour changes that
                occur with each heartbeat.
              </Text>
            </View>
          </TouchableOpacity>
          {/* <TouchableOpacity
            // onPress={() => {
            //   navigation.navigate("BinahStepThree", { type: "finger" });
            // }}
            onPress={() => {
              checkCameraPermission("finger");
            }}
          >
            <View style={styles.messageTwoEView}>
              <Image source={finger}></Image>
              <Text style={styles.messageTwoD}>Finger Scan</Text>
              <Text style={styles.messageTwoE}>
                Measures blood pulses by tracing the amount of light reflected
                from blood vessels during a number of cardiac cycles to extract
                the scan result.
              </Text>
            </View>
          </TouchableOpacity> */}
        </View>
      </View>

      <Modal
        height={380}
        isVisible={showModalCamPermission}
        showBackButton={false}
        onPressClose={() => setShowModalCamPermission(false)}
      >
        <View style={styles.modalViewCamPermission}>
          <Text style={styles.messageTwoG}>Unable to access camera</Text>
          <Text style={styles.messageTwoB}>
            To assess your heart health, One by MetLife need access to your
            camera. Enable camera access through{" "}
            <Text style={styles.messageTwoBB}>
              Settings &gt; Privacy & Security &gt; Camera &gt; MetLife One.
            </Text>
          </Text>
          <MetLifeButton
            variant="primary"
            style={styles.buttonOneA}
            text="Go to Settings"
            onPress={openAppSetting}
          />
          <MetLifeButton
            style={styles.buttonOneA}
            variant="secondary"
            text="End Assessment"
            onPress={() => {
              navigation.navigate("Home");
            }}
          />
        </View>
      </Modal>

      <CustomModal
        showModal={showModal}
        clickHandler={setShowModal}
        modalTitle="Health Risk Assessment"
      >
        <GeneralInfoContent />
      </CustomModal>
      <CustomModal
        showModal={showModal1}
        clickHandler={setShowModal1}
        modalTitle="Health Risk Assessment License"
      >
        <HRALicenseContent />
      </CustomModal>
    </>
  );
};
