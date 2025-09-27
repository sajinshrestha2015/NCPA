import React, { useState, useEffect } from "react";
import { View, Text, Image, Linking, Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useBiometrics } from "@metlife-apac/react-hooks";
import { Modal } from "@metlife-one/modal";
import { BiometricsResetModal } from "@metlife-one/biometricsresetmodal";
import { MetLifeButton } from "@metlife-one/button";
import { biometricLogin } from "../../../assets/images";
import { styles } from "./EnableBiometric.styles";

export const EnableBiometric = ({
  index,
  mobileNumber,
  password,
  onChildClose,
  onLoginSuccessful,
}) => {
  const {
    promptBiometrics,
    getBiometricsCredentials,
    saveCredentials,
    enableBiometrics,
  } = useBiometrics();
  const [isBiometricError, setIsBiometricError] = useState(false);
  const [isSkipBiometric, setIsSkipBiometric] = useState(false);
  const [showBiometricsReset, setShowBiometricsReset] = useState(false);

  useEffect(() => {
    const getData = async () => {
      if (index === 2) {
        try {
          const value = await AsyncStorage.getItem("@is-first-time-login");
          if (!value) {
            await AsyncStorage.setItem("@is-first-time-login", "true");
          }
        } catch (error) {
          console.error(error);
        }
      }
    };
    getData();
  }, [index]);

  const onEnableBiometrics = async () => {
    const biometricCredential = await getBiometricsCredentials();
    if (biometricCredential !== null && biometricCredential !== mobileNumber) {
      setShowBiometricsReset(true);
    } else {
      try {
        const prompt = await promptBiometrics();
        if (prompt.success) {
          await enableBiometrics(mobileNumber);
          await saveCredentials(mobileNumber, password);
          onChildClose();
          onLoginSuccessful();
        } else {
          throw new Error(prompt.error);
        }
      } catch (error) {
        setIsBiometricError(true);
      }
    }
  };

  const onPressContinue = async () => {
    setShowBiometricsReset(false);
    try {
      const prompt = await promptBiometrics();
      if (prompt.success) {
        await enableBiometrics(mobileNumber);
        await saveCredentials(mobileNumber, password);
        onChildClose();
        onLoginSuccessful();
      } else {
        throw new Error(prompt.error);
      }
    } catch (error) {
      setTimeout(() => setIsBiometricError(true), 350);
    }
  };

  const onSkipBiometrics = async () => {
    await saveCredentials(mobileNumber, password);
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
              onLoginSuccessful();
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
