import React from "react";
import { View, Image, TouchableOpacity, Text, Platform } from "react-native";
import PropTypes from "prop-types";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import { styles } from "./InfoCard.styles";

import { Info, Close } from "../assets/icons";

const InfoCard = ({
  children = <Text>Text</Text>,
  close = false,
  onClosePress = () => {},
  customContainerStyle = {},
  ...props
}) => {
  return (
    <View style={[styles.containerStyle, customContainerStyle]} {...props}>
      <View style={[styles.iconContainer]}>
        <Image source={Info} style={{ height: wp(6), width: wp(6) }} />
      </View>

      <View style={styles.textContainer}>{children}</View>

      {close && (
        <TouchableOpacity
          testID="infoCard-close"
          accessibilityLabel="infoCard-close"
          style={styles.iconContainer}
          onPress={onClosePress}
        >
          <Image source={Close} style={{ height: wp(6), width: wp(6) }} />
        </TouchableOpacity>
      )}
    </View>
  );
};

InfoCard.propTypes = {
  children: PropTypes.node,
  close: PropTypes.bool,
  onClosePress: PropTypes.func,
  customContainerStyle: PropTypes.object,
};

export default InfoCard;
