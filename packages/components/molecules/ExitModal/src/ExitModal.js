import React from "react";
import { Text, View } from "react-native";
import { Modal } from "@metlife-one/modal";
import { MetLifeButton } from "@metlife-one/button";
import { styles } from "./ExitModal.styles";

export const ExitModal = ({
  isVisible = false,
  titleText = "Are you sure you want to exit?",
  descriptionText = "You will lose the data you have entered.",
  primaryButtonText = "Exit",
  secondaryButtonText = "Continue",
  onPressClose,
  onPressBackdrop,
  onPressPrimaryButton,
  onPressSecondaryButton,
}) => {
  return (
    <Modal
      height={262}
      isVisible={isVisible}
      showBackButton={false}
      onPressClose={onPressClose}
      onPressBackdrop={onPressBackdrop}
    >
      <View style={styles.modalExitContainer}>
        <Text style={styles.modalExitTitle}>{titleText}</Text>
        <Text style={styles.modalExitSubtitle}>{descriptionText}</Text>
        <View style={styles.modalExitButtonContainer}>
          <MetLifeButton
            style={{ width: "48%" }}
            variant="secondary"
            text={primaryButtonText}
            onPress={onPressPrimaryButton}
          />
          <MetLifeButton
            style={{ width: "48%" }}
            variant="primary"
            text={secondaryButtonText}
            onPress={onPressSecondaryButton}
          />
        </View>
      </View>
    </Modal>
  );
};
