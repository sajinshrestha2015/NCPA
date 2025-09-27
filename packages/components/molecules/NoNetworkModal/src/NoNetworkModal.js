import React from "react";
import { Text, View } from "react-native";
import { Modal } from "@metlife-one/modal";
import { MetLifeButton } from "@metlife-one/button";
import { styles } from "./NoNetworkModal.styles";

export const NoNetworkModal = ({
  isVisible = false,
  titleText = "No internet connection.",
  descriptionText = "Your internet connection was interrupted. Please connect to Wi-Fi or mobile data and to continue.",
  primaryButtonText = "Retry",
  onPressClose,
  onPressBackdrop,
  onPress,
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
            onPress={onPress}
          />
        </View>
      </View>
    </Modal>
  );
};
