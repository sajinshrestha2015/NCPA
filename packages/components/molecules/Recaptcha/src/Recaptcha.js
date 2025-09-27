import React, { forwardRef } from "react";
import { StyleSheet, Alert, View } from "react-native";
import Recaptcha from "react-native-recaptcha-that-works";
import Config from "react-native-config";
import { Loader } from "@metlife-one/loader/src";

const recaptcha = ({ onVerify = (token = "") => {} }, ref) => {
  const size = "invisible";
  return (
    <View style={styles.safeArea}>
      <Recaptcha
        ref={ref}
        style={{ opacity: 0 }}
        lang="en"
        siteKey={Config.GOOGLE_RECAPTCHA_SITE_KEY}
        baseUrl="http://127.0.0.1" //TODO: Setup domain on Google reCAPTCHA Enterprise (use MetLife main domain since this is mobile app).
        size={size}
        theme="light"
        onLoad={() => {}}
        onClose={() => {}}
        onError={(err) => {
          Alert.alert("Error validating reCAPTCHA");
        }}
        onExpire={() => Alert.alert("reCAPTCHA expired")}
        onVerify={(token) => onVerify(token)}
        enterprise={true}
        hideBadge={false}
        loadingComponent={<Loader />}
      />
    </View>
  );
};

export const RecaptchaRef = forwardRef(recaptcha);

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
});
