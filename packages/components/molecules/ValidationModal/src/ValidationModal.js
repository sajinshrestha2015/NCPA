import React from "react";
import { View } from "react-native";
import PropTypes from "prop-types";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { FontedText } from "@metlife-one/fontedtext";
import { Button } from "@metlife-one/button";
import * as assets from "@metlife-one/assets";
import { Modal } from "@metlife-one/modal";

import { styles } from "./ValidationModal.styles";

const ValidationModal = ({
  title = "Text",
  description = "",
  primaryButtonText = "",
  secondaryButtonText = "",
  onPrimaryButtonPress,
  onSecondaryButtonPress,
  clickHandler,
  children = <></>,
  showModal = false,
  ...props
}) => {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      isVisible={showModal}
      onPressClose={clickHandler}
      onPressBackdrop={clickHandler}
      customContainerStyle={{
        height: "auto",
        paddingBottom: insets?.bottom || wp(4),
      }}
      {...props}
    >
      <View style={{ paddingHorizontal: wp(4), paddingTop: hp(2) }}>
        <FontedText text={title} customTextStyle={assets?.fontStyles?.h2} />

        {description && (
          <FontedText
            text={description}
            customTextStyle={[assets?.fontStyles?.body, { marginTop: wp(4) }]}
          />
        )}

        {children}

        <View
          style={[
            styles.buttonContainer,
            { flexDirection: secondaryButtonText ? "row" : "column" },
          ]}
        >
          {secondaryButtonText !== "" && (
            <Button
              testID={"validationModal-secondary-btn"}
              accessibilityLabel={"validationModal-secondary-btn"}
              text={secondaryButtonText}
              primary={false}
              style={styles.buttonStyle}
              onPress={onSecondaryButtonPress}
            />
          )}

          <Button
            testID={"validationModal-primary-btn"}
            accessibilityLabel={"validationModal-primary-btn"}
            text={primaryButtonText}
            style={styles.buttonStyle}
            onPress={onPrimaryButtonPress}
          />
        </View>
      </View>
    </Modal>
  );
};

ValidationModal.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  children: PropTypes.element,
  primaryButtonText: PropTypes.string,
  secondaryButtonText: PropTypes.string,
  onPrimaryButtonPress: PropTypes.func,
  onSecondaryButtonPress: PropTypes.func,
  showModal: PropTypes.bool,
};

export default ValidationModal;
