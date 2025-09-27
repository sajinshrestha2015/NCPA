import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Text, View, Image, TouchableOpacity } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Modal from "react-native-modal";

import styles from "./LoadingBarStyle";
import * as assets from "@metlife-one/assets";

/**
 * @function LoadingBar design to show processing bar when data is loading.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const LoadingBar = ({
  showModal,
  backHandler = () => {},
  whiteContainerStyle,
  initial = 3,
  final = 6,
  ...props
}) => {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={showModal}
      onRequestClose={backHandler}
      style={{ margin: 0 }}
      {...props}
    >
      <View style={styles.modalView}>
        <View style={[styles.whiteView, whiteContainerStyle]}>
          <Text style={styles.styleTxt}>Processing...</Text>
          <View style={styles.barView}>
            <LinearGradient
              colors={["#4CA9A0", "#A4CE4E"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                height: wp(3),
                width: ` ${(initial / final) * 100}%`,
              }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

LoadingBar.propTypes = {
  onPress: PropTypes.func,
  showAddBtn: PropTypes.bool,
  isFull: PropTypes.bool,
};

export default LoadingBar;
