import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Text, View, Image, TouchableOpacity } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { MetLifeButton } from "@metlife-one/button";
import { Modal } from "@metlife-one/modal";

import styles from "./RegisterUnlockPopupStyle";

/**
 * @function Show register popup nudge when user is not logged in
 * @param {Object} props
 * @returns {JSX.Element}
 *
 *
 */
const RegisterUnlockPopup = ({
  showModal,
  closeHandler,
  backHandler,
  onPrimaryButtonPress = () => {},
  onSecondaryButtonPress = () => {},
  ...props
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View>
      <View>
        <Modal
          isVisible={showModal}
          onPressClose={closeHandler}
          onPressBackdrop={backHandler}
          customContainerStyle={{
            height: "auto",
            paddingBottom: insets?.bottom || wp(4),
          }}
          {...props}
        >
          <View style={styles.paddingView}>
            <View>
              <Text style={styles.titleTxt}>
                Register to unlock more features
              </Text>
              <Text style={styles.descriptionTxt}>
                Unlock more features on 360Health by registering an account
              </Text>
            </View>

            <View style={styles.wrapperView}>
              <MetLifeButton
                style={styles.btnView}
                variant="primary"
                text="Register Now"
                onPress={onPrimaryButtonPress}
              />
              <MetLifeButton
                //testID="join-us-button"
                style={styles.btnView}
                variant="secondary"
                text="View 360Health Benefits"
                onPress={onSecondaryButtonPress}
              />
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );
};

RegisterUnlockPopup.propTypes = {
  onSecondaryButtonPress: PropTypes.func,
  onPrimaryButtonPress: PropTypes.func,
  closeHandler: PropTypes.func,
  backHandler: PropTypes.func,
  showModal: PropTypes.bool,
};

export default RegisterUnlockPopup;
