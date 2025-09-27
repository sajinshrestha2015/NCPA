import React from "react";
import { Text, View } from "react-native";
import { Modal } from "@metlife-one/modal";
import { Loader } from "@metlife-one/loader";
import { MetLifeButton } from "@metlife-one/button";
import { useAuth } from "@metlife-apac/react-hooks";
import { styles } from "./LogoutModal.styles";

export const LogoutModal = ({
  isVisible = false,
  onPressClose,
  onPressBackdrop,
  onPressCancel,
  onPressLogout,
}) => {
  const { isLoading } = useAuth();
  return (
    <>
      {isLoading && <Loader />}
      {!isLoading && (
        <Modal
          height={262}
          isVisible={isVisible}
          showBackButton={false}
          onPressClose={onPressClose}
          onPressBackdrop={onPressBackdrop}
        >
          <View style={styles.modalExitContainer}>
            <Text style={styles.modalExitTitle}>Log out</Text>
            <Text style={styles.modalExitSubtitle}>
              Are you sure you want to log out?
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
                text="Log Out"
                onPress={onPressLogout}
              />
            </View>
          </View>
        </Modal>
      )}
    </>
  );
};
