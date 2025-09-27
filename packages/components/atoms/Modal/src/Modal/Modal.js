import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import RNModal from "react-native-modal";
import { back, close } from "../../assets/icons";
import { styles } from "./Modal.styles";

import { ToastPopup } from "@metlife-one/toastpopup";
import { ToastProvider } from "react-native-toast-notifications";

export const Modal = ({
  showCross = true,
  children,
  isVisible,
  height,
  title = null,
  showBackButton = false,
  showCloseButton = true,
  onPressBack = () => {
    __DEV__ && console.log("onPressBack");
  },
  onPressClose = () => {
    __DEV__ && console.log("onPressClose");
  },
  onPressBackdrop = () => {
    __DEV__ && console.log("onPressBackdrop");
  },
  customContainerStyle = {},
  ...props
}) => {
  return (
    <>
      <RNModal
        {...props}
        testID="customModal-backdrop-btn"
        accessibilityLabel="customModal-backdrop-btn"
        style={{ margin: 0 }}
        isVisible={isVisible}
        statusBarTranslucent={true}
        backdropTransitionOutTiming={0}
        onBackdropPress={onPressBackdrop}
        onBackButtonPress={onPressBackdrop}
      >
        {/* <ToastProvider textStyle={{ zIndex: 9998, fontSize: 8 }}> */}
        <View
          style={[styles.container, { height: height }, customContainerStyle]}
        >
          {/* Modal Header */}
          <View style={styles.headerContainer}>
            {showBackButton && (
              <TouchableOpacity
                testID="customModal-back-btn"
                accessibilityLabel="customModal-back-btn"
                style={styles.iconLeft}
                onPress={onPressBack}
              >
                <Image style={styles.icon} source={back} />
              </TouchableOpacity>
            )}
            <Text style={styles.modalTitle}>{title}</Text>
            {showCross && showCloseButton && (
              <TouchableOpacity
                testID="customModal-close-btn"
                accessibilityLabel="customModal-close-btn"
                style={styles.iconRight}
                onPress={onPressClose}
              >
                <Image style={styles.icon} source={close} />
              </TouchableOpacity>
            )}
          </View>
          <View style={styles.divider} />

          {/* Modal Content */}
          <View>{children}</View>
        </View>
        <ToastPopup></ToastPopup>
        {/* </ToastProvider> */}
      </RNModal>
    </>
  );
};
