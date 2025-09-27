import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  Linking,
  Platform,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useBiometrics } from "@metlife-apac/react-hooks";
import { Modal } from "@metlife-one/modal";
import { BiometricsResetModal } from "@metlife-one/biometricsresetmodal";
import { MetLifeButton } from "@metlife-one/button";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";
import { biometricLogin } from "../../../assets/images";
import { useAuth } from "@metlife-apac/react-hooks";
import { registrationAnalytics } from "@metlife-one/adobeanalytics";

const { width, height } = Dimensions.get("window");

export const EnableBiometric = ({ onChildClose, details, isActiveView }) => {
  const navigation = useNavigation();
  const {
    promptBiometrics,
    enableBiometrics,
    getBiometricsCredentials,
    saveCredentials,
  } = useBiometrics();
  const [isBiometricError, setIsBiometricError] = useState(false);
  const [isSkipBiometric, setIsSkipBiometric] = useState(false);
  const [showBiometricsReset, setShowBiometricsReset] = useState(false);

  const { profile } = useAuth();

  useEffect(() => {
    if (isActiveView === true) {
      registrationAnalytics("biometricState", profile);
    }
  }, [isActiveView]);

  const onEnableBiometrics = async () => {
    const biometricCredential = await getBiometricsCredentials();
    if (
      biometricCredential !== null &&
      biometricCredential !== details.mobileNumber
    ) {
      setShowBiometricsReset(true);
    } else {
      try {
        const prompt = await promptBiometrics();
        if (prompt.success) {
          await enableBiometrics(details.mobileNumber);
          await saveCredentials(details.mobileNumber, details.password);
          onChildClose();
          registrationAnalytics("biometricEnableAction", profile);
          navigation.navigate("RegistrationSuccess");
        } else {
          throw new Error(prompt.error);
        }
      } catch (error) {
        registrationAnalytics(
          "registrationError",
          profile,
          null,
          "NCPA: Account Registration - Enable Biometric",
          "NCPA: Account Registration - Create Password",
          `Registration Error`
        );
        setIsBiometricError(true);
        console.error(error);
      }
    }
  };

  const onPressContinue = async () => {
    try {
      setShowBiometricsReset(false);
      const prompt = await promptBiometrics();
      if (prompt.success) {
        await enableBiometrics(details.mobileNumber);
        await saveCredentials(details.mobileNumber, details.password);
        onChildClose();
        navigation.navigate("RegistrationSuccess");
      } else {
        throw new Error(prompt.error);
      }
    } catch (error) {
      setTimeout(() => setIsBiometricError(true), 350);
    }
  };

  const onSkipBiometrics = async () => {
    registrationAnalytics("biometricSkipAction", profile);
    setIsSkipBiometric(true);
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.textContainer}>
          <Text style={styles.text}>Enable Biometric Authentication</Text>
          <Text style={styles.subtitleText}>
            You can now use biometric authentication for a more secure and
            faster login to your MetLife account.
          </Text>
          <Image style={styles.image} source={biometricLogin} />
        </View>
        <View style={{ flex: 0.5, justifyContent: "flex-end" }}>
          <View style={styles.buttonContainer}>
            <MetLifeButton
              style={{ width: "48%" }}
              variant="secondary"
              text="Skip for now"
              onPress={onSkipBiometrics}
            />
            <MetLifeButton
              style={{ width: "48%" }}
              variant="primary"
              text="Enable Biometric"
              onPress={onEnableBiometrics}
            />
          </View>
        </View>
      </View>

      {/* Biometric Error Modal */}
      <Modal
        isVisible={isBiometricError}
        onPressClose={() => setIsBiometricError(false)}
        onPressBackdrop={() => setIsBiometricError(false)}
      >
        <View style={styles.modalContentContainer}>
          <Text style={styles.modalTitle}>
            Unable to setup Biometric Authentication.
          </Text>
          <Text style={styles.modalSubtitle}>
            To set up biometric authentication, MetLife One need access to your
            biometric ID. Enable{" "}
            {Platform.OS === "ios" ? "Face ID" : "Fingerprint"} access through{" "}
            <Text style={styles.modalSubtitleBold}>
              Settings &gt;{" "}
              {Platform.OS === "ios"
                ? "Face ID & Passcode"
                : "Security & Fingerprint"}
            </Text>
          </Text>
          <MetLifeButton
            isFullWidth
            text="Go to Settings"
            onPress={() => {
              setIsBiometricError(false);
              if (Platform.OS === "android") {
                Linking.sendIntent("android.settings.SECURITY_SETTINGS");
              } else {
                Linking.openSettings();
              }
              registrationAnalytics("biometricSettingAction", profile);
            }}
          />
        </View>
      </Modal>

      {/* Skip Biometric Modal */}
      <Modal
        isVisible={isSkipBiometric}
        onPressClose={() => setIsSkipBiometric(false)}
        onPressBackdrop={() => setIsSkipBiometric(false)}
      >
        <View style={styles.modalContentContainer}>
          <Text style={styles.modalTitle}>
            Confirm to skip a more secure and faster login?
          </Text>
          <Text style={styles.modalSubtitle}>
            You can always set it up later in Settings.
          </Text>
          <MetLifeButton
            isFullWidth
            text="Skip Biometric Authentication"
            onPress={() => {
              setIsSkipBiometric(false);
              onChildClose();
              navigation.navigate("RegistrationSuccess");
            }}
          />
        </View>
      </Modal>

      {/* Biometricsxists Modal */}
      <BiometricsResetModal
        isVisible={showBiometricsReset}
        onPressClose={() => setShowBiometricsReset(false)}
        onPressBackdrop={() => setShowBiometricsReset(false)}
        onPressCancel={() => setShowBiometricsReset(false)}
        onPressContinue={onPressContinue}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    width,
    height: height - 120,
    paddingHorizontal: 16,
  },
  textContainer: {
    flex: 0.5,
    justifyContent: "space-between",
  },
  text: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 28,
    letterSpacing: -0.25,
    color: COLORS.darkestgray,
    textAlign: "center",
    marginTop: 100,
  },
  subtitleText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
    textAlign: "center",
    marginTop: 10,
  },
  image: {
    width: 345,
    height: 275,
    resizeMode: "contain",
    alignSelf: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 35,
  },
  modalContentContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 35,
  },
  modalTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    lineHeight: 24,
    color: COLORS.darkestgray,
    marginBottom: 20,
  },
  modalSubtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
    marginBottom: 30,
  },
  modalSubtitleBold: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
    marginBottom: 30,
  },
});
