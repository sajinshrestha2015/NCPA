import React, { useContext } from "react";
import { Text, View } from "react-native";
import { Modal } from "@metlife-one/modal";
import { MetLifeButton } from "@metlife-one/button";
import { styles } from "./Logout.styles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

const Logout = ({
  userName = "",
  showModal = false,
  titleText = "Log out",
  descriptionText = "Are you sure you want to Log out?",
  primaryButtonText = "Cancel",
  secondaryButtonText = "Log out",
  onPressClose,
  onPressBackdrop,
  onPressPrimaryButton,
  onPressSecondaryButton,
}) => {
  const navigation = useNavigation();
  const onPressLogout = () => {
    AsyncStorage.removeItem("token");
    navigation.navigate("Home", { isLoggedOut: true });
    logoutHandler();
  };

  const logoutHandler = async () => {
    const axiosConfig = {
      timeout: 100000,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET,PUT,POST,DELETE,PATCH,OPTIONS",
        "Access-Control-Allow-Headers":
          "Origin, Content-Type, Access-Control-Allow-Headers, Authorization, X-Auth-Token",
        "Content-Type": "application/json",
        // platform: DEVICE_OS,
        // appVersion: APPLICATION_VERSION,
        Authorization: token ? `Bearer ${token}` : "",
        requester: { trxn_id: userName, device_id: "" },
      },
    };

    try {
      // WORKAROUND: Encounter ERR_NETWORK when calling https in android.
      // Error message - java.security.cert.CertPathValidatorException: Trust anchor for certification path not found.
      //let protocol = Platform.OS == "ios" ? "https" : "http";
      let url = "http://dev.aks-ingress.apac-ppx.metlife.com/security/logout";

      // WORKAROUND: For now, use the simple async/await approach to call API
      let result = await axios.get(url, axiosConfig);

      if (result.status == "200") {
      }
    } catch (error) {}
  };

  return (
    <Modal
      height={262}
      isVisible={showModal}
      showBackButton={false}
      onPressClose={onPressClose}
      onPressBackdrop={onPressBackdrop}
    >
      <View style={styles.modalLogoutContainer}>
        <Text style={styles.modalLogoutTitle}>{titleText}</Text>
        <Text style={styles.modalLogoutSubtitle}>{descriptionText}</Text>
        <View style={styles.modalLogoutButtonContainer}>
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
            onPress={onPressLogout}
          />
        </View>
      </View>
    </Modal>
  );
};

export { Logout };
