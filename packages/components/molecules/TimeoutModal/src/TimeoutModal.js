import React, { useEffect } from "react";
import { Dimensions, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Modal } from "@metlife-one/modal";
import { MetLifeButton } from "@metlife-one/button";
import { styles } from "./TimeoutModal.styles";
import { useAuth } from "@metlife-apac/react-hooks";

export const TimeoutModal = ({ isVisible = true }) => {
  const { logout } = useAuth();
  const navigation = useNavigation();

  useEffect(() => {
    const init = async () => {
      try {
        await logout();
      } catch (error) {
        console.error(error);
      }
    };
    init();
  }, []);

  return (
    <View
      style={{
        height: Dimensions.get("window").height,
        width: Dimensions.get("window").width,
      }}
    >
      <Modal
        isVisible={isVisible}
        showBackButton={false}
        showCloseButton={false}
      >
        <View style={styles.modalExitContainer}>
          <Text style={styles.modalExitTitle}>Your session has expired.</Text>
          <Text style={styles.modalExitSubtitle}>
            30 minutes has passed since your last login, so the session has
            expired. Please re-login.
          </Text>
          <View style={styles.modalExitButtonContainer}>
            <MetLifeButton
              isFullWidth
              variant="primary"
              text="OK"
              onPress={() => {
                try {
                  navigation.pop();
                } catch (e) {}
              }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

// Previous Message
// To maintain security, your session to the app periodically expires. To reconnect and continue to use MetLife Nepal app, please login.
