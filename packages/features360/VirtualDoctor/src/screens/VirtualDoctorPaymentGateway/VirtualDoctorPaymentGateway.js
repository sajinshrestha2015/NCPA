import React, { useState, useEffect } from "react";
import { View, SafeAreaView, KeyboardAvoidingView } from "react-native";
import Toast from "react-native-toast-message";
import { WebView } from "react-native-webview";

import { Modal } from "@metlife-one/modal";

import styles from "./VirtualDoctorPaymentGateway.styles";

const VirtualDoctorPaymentGateway = ({ navigation, route }) => {
  const [showModal, setShowModal] = useState(false);
  const { data, title } = route?.params;

  useEffect(() => {
    setTimeout(() => {
      setShowModal(true);
    }, 300);
  });

  const getQueryParams = (url) => {
    const paramArr = url.slice(url.indexOf("?") + 1).split("&");
    const params = {};
    paramArr.map((param) => {
      const [key, val] = param.split("=");
      params[key] = decodeURIComponent(val);
    });
    return params;
  };

  const handleCloseModal = () => {
    setShowModal(false);

    setTimeout(() => {
      navigation.navigate({
        name: "VirtualDoctorConfirmation",
        params: { screen: "payment" },
        merge: true,
      });
    }, 300);
  };

  return (
    <Modal
      isVisible={showModal}
      onPressBackdrop={handleCloseModal}
      onPressClose={handleCloseModal}
      customContainerStyle={{ height: "100%" }}
      title={`${title}`}
    >
      <View style={{ height: "100%" }}>
        <SafeAreaView style={styles.safearea}>
          <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
            <WebView
              setBuiltInZoomControls={false}
              textZoom={100}
              testID="homeTestingPaymentGateway-web-view"
              accessibilityLabel="homeTestingPaymentGateway-web-view"
              showsVerticalScrollIndicator={false}
              source={{
                uri: data,
              }}
              originWhitelist={["*"]}
              scalesPageToFit={true}
              injectedJavaScript="window.ReactNativeWebView.postMessage(document.body.scrollHeight)"
              style={{
                backgroundColor: "white",
                flex: 1,
              }}
              onNavigationStateChange={(logs) => {
                const params = getQueryParams(logs.url);
                /**
                 * api.checkout.com.np/payment-success
                 *
                 */
                if (logs.url.includes("/payment-success")) {
                  setShowModal(false);
                  navigation.navigate("VirtualDoctorPaymentConfirmation", {
                    success: false,
                  });
                } else if (
                  logs?.url?.includes("/payment-failure") ||
                  logs?.url?.includes("/connectipswebgw/failedru") ||
                  (logs?.url?.includes("https://khalti.com/") &&
                    logs?.url?.includes("CANCEL")) ||
                  logs?.url == "https://khalti.com/"
                ) {
                  handleCloseModal();
                }
              }}
            />
          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>
    </Modal>
  );
};

export default VirtualDoctorPaymentGateway;
