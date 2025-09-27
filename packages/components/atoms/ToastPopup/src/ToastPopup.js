import React from "react";
import { Image, TouchableOpacity, View, Text } from "react-native";
import Toast from "react-native-toast-message";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

import { styles } from "./ToastPopup.styles";
import { Alert, Check, Close } from "../assets/icons";

const ToastPopup = ({ ...props }) => {
  const ToastView = ({ text1, type }) => {
    return (
      <View
        style={[
          styles.toastContainer,
          {
            backgroundColor:
              type === "error"
                ? assets.toastErrorColor
                : assets.toastSuccessColor,
          },
        ]}
      >
        <Image
          source={type === "error" ? Alert : Check}
          style={styles.iconStyle}
        />

        <View style={{ flex: 1, marginLeft: wp(2), justifyContent: "center" }}>
          <Text style={styles.textStyle} numberOfLines={3}>
            {text1}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.closeButtonContainer}
          onPress={() => {
            Toast.show({
              text1,
              type,
              visibilityTime: type === "error" ? 8000 : 5000,
            });
            setTimeout(() => {
              Toast.hide({});
            }, 100);
          }}
        >
          <Image source={Close} style={styles.iconStyle} />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <Toast
      ref={(ref) => Toast.setRef(ref)}
      config={{
        success: ({ text1, props }) => (
          <ToastView text1={text1} type={"success"} {...props} />
        ),
        error: ({ text1, props }) => (
          <ToastView text1={text1} type={"error"} {...props} />
        ),
        autoHide: true,
        onPress: () => {
         Toast.hide();
        },
      }}
      visibilityTime={5000}
      {...props}
    />
  );
};

export default ToastPopup;
