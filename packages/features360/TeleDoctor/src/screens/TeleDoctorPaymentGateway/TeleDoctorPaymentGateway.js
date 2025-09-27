import React, { useState, useEffect } from "react";
import { View, SafeAreaView, KeyboardAvoidingView } from "react-native";

import { WebView } from "react-native-webview";
import { Modal } from "@metlife-one/modal";

import styles from "./TeleDoctorPaymentGateway.styles";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
import { useAuth } from "@metlife-apac/react-hooks";

const TeleDoctorPaymentGateway = ({ navigation, route }) => {
  const [showModal, setShowModal] = useState(false);
  const { data, title } = route.params;

  const getQueryParams = (url) => {
    const paramArr = url.slice(url.indexOf("?") + 1).split("&");
    const params = {};
    paramArr.map((param) => {
      const [key, val] = param.split("=");
      params[key] = decodeURIComponent(val);
    });
    return params;
  };
  const { profile } = useAuth();

  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: title + " payment gateway/payment methods/tele doc/np one",
      previousPage: "payment methods/tele doc/np one",
      profile: profile,
      formName: "Tele Doctor Form",
    };
    xdmEdgeSendEvent(data);
    setTimeout(() => {
      setShowModal(true);
    }, 300);
  }, []);

  const handleCloseModal = () => {
    setShowModal(false);

    setTimeout(() => {
      navigation.navigate({
        name: "TeleDoctorConfirmation",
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
                // __DEV__ && console.log(onsole.log("logs", logs);

                const params = getQueryParams(logs.url);
                // __DEV__ && console.log(onsole.log("THe datata", params);
                /**
                 * api.checkout.com.np/payment-success
                 *
                 */
                if (logs.url.includes("/payment-success")) {
                  setShowModal(false);
                  navigation.navigate("TeleDoctorPaymentConfirmation", {
                    success: false,
                    title,
                  });
                } else if (
                  logs.url.includes("/payment-failure") ||
                  logs.url.includes("/connectipswebgw/failedru") ||
                  logs.url.includes("com/canceled") ||
                  (logs.url.includes("https://khalti.com/") &&
                    logs.url.includes("CANCEL")) ||
                  logs.url == "https://khalti.com/"
                ) {
                  handleCloseModal();
                } else {
                  // alert("pending");
                }
              }}
            />
          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>
    </Modal>
  );
};

export default TeleDoctorPaymentGateway;
