import React from "react";
import { Text, View } from "react-native";
import { Modal } from "@metlife-one/modal";
import { MetLifeButton } from "@metlife-one/button";
import { styles } from "./ServerErrorModal.styles";

export const ServerErrorModal = ({
  isVisible = false,
  titleText = "Something went wrong.",
  descriptionText = "We are sorry, an unexpected error has occurred. You can wait a bit and try again or restart this app. If this error repeats, please contact our customer support.",
  primaryButtonText = "Retry",
  secondaryButtonText = "Contact Customer Support",
  onPressClose,
  onPressBackdrop,
  onPressPrimaryButton,
  onPressSecondaryButton,
}) => {
  return (
    <Modal
      isVisible={isVisible}
      showBackButton={false}
      onPressClose={onPressClose}
      onPressBackdrop={onPressBackdrop}
    >
      <View style={styles.modalContainer}>
        <Text style={styles.modalTitle}>{titleText}</Text>
        <Text style={styles.modalSubtitle}>{descriptionText}</Text>
        <View style={styles.modalButtonContainer}>
          <MetLifeButton
            isFullWidth
            variant="primary"
            text={primaryButtonText}
            onPress={onPressPrimaryButton}
          />
          <MetLifeButton
            style={{ marginTop: 10 }}
            isFullWidth
            variant="secondary"
            text={secondaryButtonText}
            onPress={onPressSecondaryButton}
          />
        </View>
      </View>
    </Modal>
  );
};
