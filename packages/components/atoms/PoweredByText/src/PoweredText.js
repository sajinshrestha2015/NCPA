import {
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import PropTypes from "prop-types";
import React from "react";
import { Peacenepal } from "../assets";
import * as assets from "@metlife-one/assets";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

const PoweredByText = ({
  customContainerStyle = {},
  text = "Powered by Peace Nepal DOT Com",
  onPress = () => Linking.openURL("https://www.peacenepal.com/"),
  ...props
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.container, customContainerStyle]}
    >
      <Text style={styles.containerText} {...props}>
        {text}
      </Text>
      <Image style={styles.containerImage} source={Peacenepal}></Image>
    </TouchableOpacity>
  );
};
PoweredByText.propTypes = {
  customContainerStyle: PropTypes.object,
  text: PropTypes.string,
};

export default PoweredByText;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    marginBottom: wp(4),
  },
  containerText: {
    color: assets.textLighterColor,
    fontSize: assets.fontSizes.labels,
    paddingHorizontal: wp(0.5),
    fontFamily: assets.fontFamily.NotoSans.Regular,
  },
  containerImage: { width: wp(8.5) },
});
