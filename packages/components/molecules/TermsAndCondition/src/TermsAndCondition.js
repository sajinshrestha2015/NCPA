import React, { useState, forwardRef } from "react";
import { View, Text, StyleSheet, SafeAreaView } from "react-native";
import { Checkbox } from "@metlife-one/metlife-one-checkbox";
import { useModal } from "@metlife-apac/react-hooks";
import { Modal } from "@metlife-one/modal";
import { PrivacyStatement, TandC } from "./Content/index";
import { COLORS } from "@metlife-one/colors";
import { fontFamily } from "@metlife-one/assets";
import { PopupTandC } from "./Content/components/PopupTandC";

const termsandcondition = (
  {
    style,
    value,
    isChecked = false,
    isDisabled = false,
    isError = false,
    errorMessage = "",
    onCheck = (checked = true) => {},
    onCheckWithValue = (value) => {},
  },
  ref,
  ...props
) => {
  const { toggle, isShowing } = useModal();
  const [content, setContent] = useState({});

  //To manage content
  const popupContent = {
    tnc: { title: "Terms and Conditions", body: <TandC /> },
    privacy: { title: "Privacy Statement", body: <PrivacyStatement /> },
  };
  return (
    <>
      <View style={style}>
        <Checkbox
          {...props}
          ref={ref}
          value={value}
          isChecked={isChecked}
          isError={isError}
          isDisabled={isDisabled}
          errorMessage={errorMessage}
          onCheck={(checked) => onCheck(checked)}
          onCheckWithValue={(value) => onCheckWithValue(value)}
        >
          <View style={{ flex: 1, marginLeft: 8 }}>
            <Text style={styles.text}>
              I have read and agreed to the <PopupTandC type="tnc" /> and{" "}
              <PopupTandC type="privacy" /> of MetLife services.
            </Text>
          </View>
        </Checkbox>
      </View>

      <Modal
        isVisible={isShowing}
        showBackButton={false}
        onPressClose={toggle}
        onPressBackdrop={toggle}
        title={content.title}
      >
        <SafeAreaView style={{ marginBottom: 50 }}>{content.body}</SafeAreaView>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  text: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
  },
  textLink: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: -0.16,
    color: COLORS.blue2,
  },
});

export const TermsAndCondition = forwardRef(termsandcondition);
