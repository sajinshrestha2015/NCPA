import React, { useState } from "react";
import {
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
} from "react-native";
import { HeaderWithSteps } from "@metlife-one/header";
import { ExitModal } from "@metlife-one/exitmodal";
import styles from "./ChooseApplication.style";
import FAQ from "../FAQ/Faq";
import { CustomModal } from "@metlife-one/custommodal";

const ChooseApplication = ({ navigation }) => {
  const [showModal, setShowModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const MARS_URL =
    "https://emars.metlife.com.np/candidate/module/candidate-registration";

  return (
    <>
      <HeaderWithSteps
        title="Choose application"
        currentStep={1}
        finalStep={2}
        showProgressBar
        showBackButton={false}
        showCloseButton
        onPressClose={() => setShowExitModal(true)}
      />
      <ScrollView>
        <View style={[styles.bodyContainer]}>
          <TouchableOpacity
            style={[styles.cardContainer]}
            onPress={() => {
              navigation.navigate("FillDetailsAgent", { from: "BecomeAgent" });
            }}
          >
            <View style={[styles.titleRow]}>
              <Text style={[styles.titleText]}>Novice Applicant</Text>
              <Image
                source={require("../../../assets/icon/novice.png")}
                style={[styles.titleIcon]}
              />
            </View>
            <Text style={[styles.descText]}>
              If you are new to the industry and have no prior industry
              knowledge, do not worry! Select this and our representative will
              reach out and guide you on how to kickstart a career with MetLife.
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.cardContainer]}
            onPress={() => {
              Linking.openURL(MARS_URL);
            }}
          >
            <View>
              <View style={[styles.titleRow]}>
                <Text style={[styles.titleText]}>Experienced Applicant</Text>
                <Image
                  source={require("../../../assets/icon/expert.png")}
                  style={[styles.titleIcon]}
                />
              </View>
              <Text style={[styles.descText]}>
                If you have exposure and experience in the insurance industry,
                select this to proceed to register and kickstart our MetLife
                training programme!
              </Text>
              <Text style={[styles.remarkText]}>
                You will be redirected to Metlife’s website
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={{ marginTop: "30%" }}
            onPress={() => setShowModal(true)}
          >
            <Text style={[styles.faqText]}>Learn more in FAQ</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <CustomModal
        showModal={showModal}
        clickHandler={setShowModal}
        modalTitle="Frequently Asked Questions"
      >
        <FAQ modelClick={() => setShowModal(false)}></FAQ>
      </CustomModal>
      <ExitModal
        isVisible={showExitModal}
        descriptionText="You will be redirected to Home page."
        onPressClose={() => setShowExitModal(false)}
        onPressBackdrop={() => setShowExitModal(false)}
        onPressPrimaryButton={() => navigation.navigate("Home")}
        onPressSecondaryButton={() => setShowExitModal(false)}
      />
    </>
  );
};

export { ChooseApplication };
