import React, { useState } from "react";
import { Alert, Image, Text, TouchableOpacity, View } from "react-native";
import RNModal from "react-native-modal";
import { WebView } from "react-native-webview";
import { MetLifeButton } from "@metlife-one/button";
import { WebviewLoader } from "./components/WebviewLoader";
import { back, close } from "../assets/icons";
import { styles } from "./ModalWithWebview.styles";

export const ModalWithWebview = ({
  isVisible,
  height = "100%",
  title = null,
  hyperlink,
  showBackButton = false,
  showCloseButton = true,
  onPressBack = () => {},
  onPressClose = () => {},
  onPressBackdrop = () => {},
  ...props
}) => {
  const [isError, setIsError] = useState(false);

  const INJECTED_JAVASCRIPT = `
    document.querySelector(".global-header").style.display = "none";
    document.querySelector(".subnav-node").style.display = "none";
    document.querySelector("body").style.paddingTop = "0px";
    true;`;

  return (
    <>
      <RNModal
        {...props}
        style={{ margin: 0 }}
        isVisible={isVisible}
        statusBarTranslucent={true}
        backdropTransitionOutTiming={0}
        onBackdropPress={onPressBackdrop}
        onBackButtonPress={onPressBackdrop}
      >
        <View
          style={[
            styles.container,
            isError ? { height: 383 } : { height: "100%" },
          ]}
        >
          {/* Modal Header */}
          <View style={styles.headerContainer}>
            {showBackButton && (
              <TouchableOpacity style={styles.iconLeft} onPress={onPressBack}>
                <Image style={styles.icon} source={back} />
              </TouchableOpacity>
            )}
            <Text style={styles.modalTitle}>{title}</Text>
            {showCloseButton && (
              <TouchableOpacity style={styles.iconRight} onPress={onPressClose}>
                <Image style={styles.icon} source={close} />
              </TouchableOpacity>
            )}
          </View>
          <View style={styles.divider} />

          {/* Modal Content */}
          <View style={{ width: "100%", height: "100%" }}>
            {isError && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorTitle}>Something went wrong.</Text>
                <Text style={styles.errorSubtitle}>
                  We are sorry, an unexpected error has occurred. You can wait a
                  bit and try again or restart this app. If this error repeats,
                  please contact our customer support.
                </Text>
                <MetLifeButton
                  style={{ marginTop: 20 }}
                  variant="primary"
                  isFullWidth
                  text="Retry"
                  onPress={() => setIsError(false)}
                />
                <MetLifeButton
                  style={{ marginTop: 10 }}
                  isFullWidth
                  variant="secondary"
                  text="Contact Customer Support"
                />
              </View>
            )}
            {!isError && (
              <WebView
                setBuiltInZoomControls={false}
                source={{ uri: hyperlink }}
                // originWhitelist={[
                //   "https://www.metlife.com",
                //   "https://www.metlife.com.np",
                //   "https://epay.metlife.com.np",
                //   "https://metlifeglobal.demdex.net",
                // ]}
                contentInset={{ top: -50 }}
                javaScriptEnabled={true}
                injectedJavaScript={INJECTED_JAVASCRIPT}
                startInLoadingState={true}
                renderLoading={() => <WebviewLoader />}
                onMessage={() => {}}
                onError={() => setIsError(true)}
                onHttpError={() => setIsError(true)}
              />
            )}
          </View>
        </View>
      </RNModal>
    </>
  );
};
