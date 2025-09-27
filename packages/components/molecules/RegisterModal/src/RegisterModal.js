import React, { useEffect } from "react";
import { Text, View } from "react-native";
import { CustomModal } from "@metlife-one/custommodal";
import { MetLifeButton } from "@metlife-one/button";
import { styles } from "./RegisterModal.styles.js";

export const RegisterModal = ({
  isOpen = false,
  titleText = "Would you like to register an account?",
  descriptionText = "Register an account to receive the latest benefits on our insurance plans or Click on the close button to complete your form submission.",
  primaryButtonText = "Register Now",
  onPressClose,
  onPressPrimaryButton,
}) => {
  return (
    <CustomModal showModal={isOpen} type="warning" clickHandler={onPressClose}>
      <View style={styles.modalExitContainer}>
        <Text style={styles.modalExitTitle}>{titleText}</Text>
        <Text style={styles.modalExitSubtitle}>{descriptionText}</Text>
        <View style={styles.modalExitButtonContainer}>
          <MetLifeButton
            style={{ width: "100%" }}
            variant="primary"
            text={primaryButtonText}
            onPress={onPressPrimaryButton}
          />
        </View>
      </View>
    </CustomModal>
  );
};
