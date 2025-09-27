import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from "react-native";
import { Checkbox } from "@metlife-one/metlife-one-checkbox";
import { useModal } from "@metlife-apac/react-hooks";
import { CustomModal } from "@metlife-one/custommodal";
import { COLORS } from "@metlife-one/colors";
import { fontFamily, fontSizes } from "@metlife-one/assets";
import { PrivacyStatement, TandC } from "../index";

const PopupTandC = ({ style, type = "tnc", onPress = () => {} }) => {
  const { toggle, isShowing } = useModal();
  const popupContent = {
    tnc: { title: "Terms and Conditions", body: <TandC /> },
    privacy: { title: "Privacy Statement", body: <PrivacyStatement /> },
  };

  const [content, setContent] = useState({});

  const ContentType = () => {
    if (type === "tnc") {
      return (
        <TouchableWithoutFeedback
          testID="popupTandC-termslink-btn"
          accessibilityLabel="popupTandC-termslink-btn"
          onPress={() => {
            onPress();
            toggle();
            setContent(popupContent.tnc);
          }}
        >
          <Text style={[styles.contentBold, style]}>Terms and Conditions</Text>
        </TouchableWithoutFeedback>
      );
    }
    if (type === "privacy") {
      return (
        <TouchableWithoutFeedback
          testID="popupTandC-privacylink-btn"
          accessibilityLabel="popupTandC-privacylink-btn"
          onPress={() => {
            onPress();
            toggle();
            setContent(popupContent.privacy);
          }}
        >
          <Text style={[styles.contentBold, style]}>Privacy Statement</Text>
        </TouchableWithoutFeedback>
      );
    }
  };
  return (
    <>
      <ContentType />
      <CustomModal
        showModal={isShowing}
        clickHandler={toggle}
        modalTitle={content.title}
      >
        {content.body}
      </CustomModal>
    </>
  );
};

const styles = StyleSheet.create({
  contentBold: {
    color: COLORS.blue2,
    fontFamily: fontFamily.NotoSans.Bold,
  },
});

export { PopupTandC };
