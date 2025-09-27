import React from "react";
import { Text, View } from "react-native";
import { Modal } from "@metlife-one/modal";
import { MetLifeButton } from "@metlife-one/button";
import { styles } from "./BiometricsResetModal.styles";

export const BiometricsResetModal = ({
  isVisible = false,
  onPressClose,
  onPressBackdrop,
  onPressCancel,
  onPressContinue,
}) => {
  return (
    <Modal
      isVisible={isVisible}
      showBackButton={false}
      onPressClose={onPressClose}
      onPressBackdrop={onPressBackdrop}
    >
      <View style={styles.modalExitContainer}>
        <Text style={styles.modalExitTitle}>
          Biometric login has previously been set for different user credential
          in this device.
        </Text>
        <Text style={styles.modalExitSubtitle}>
          If you enable the biometric login for the new user then you will no
          longer be able to use the biometric login for previously linked
          credential.
        </Text>
        <View style={styles.modalExitButtonContainer}>
          <MetLifeButton
            style={{ width: "48%" }}
            variant="secondary"
            text="Cancel"
            onPress={onPressCancel}
          />
          <MetLifeButton
            style={{ width: "48%" }}
            variant="primary"
            text="Continue"
            onPress={onPressContinue}
          />
        </View>
      </View>
    </Modal>
  );
};
