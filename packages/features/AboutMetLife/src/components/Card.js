import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PropTypes from "prop-types";
import { COLORS } from "@metlife-one/colors";
import { fontFamily } from "@metlife-one/assets";

const truncate = (text = "", maxLength = 0, separator = " ") => {
  if (text.length <= maxLength) {
    return text;
  }
  return text.substr(0, text.lastIndexOf(separator, maxLength));
};

export const Card = ({
  title = "",
  description = "",
  image,
  testId = "test001",
  onPress = () => {},
}) => {
  return (
    <TouchableOpacity style={[styles.card, styles.shadow]} onPress={onPress} testID={testId}>
      <Image source={image} style={styles.image} />
      <View style={styles.infoContainer}>
        <View>
          <Text style={styles.title}>{title}</Text>
          <Text numberOfLines={3} style={styles.description}>
            {description}
          </Text>
        </View>
        <Text style={styles.readMore}>Read More</Text>
      </View>
    </TouchableOpacity>
  );
};

Card.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  image: PropTypes.node,
  onPress: PropTypes.func,
};

const styles = StyleSheet.create({
  card: {
    minHeight: 160,
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: COLORS.lightgray,
    overflow: "hidden",
    marginBottom: 15,
  },
  shadow: {
    shadowColor: COLORS.darkgray,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 5,
    elevation: 2,
  },
  image: {
    maxWidth: 130,
    maxHeight: 166,
    resizeMode: "cover",
  },
  infoContainer: {
    flex: 1,
    justifyContent: "space-between",
    paddingLeft: 12,
    paddingRight: 6,
    paddingTop: 15,
    paddingBottom: 10,
  },
  title: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    lineHeight: 24,
    color: COLORS.darkestgray,
    marginBottom: 5,
  },
  description: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.darkestgray,
    textAlign: "justify",
  },
  readMore: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 14,
    lineHeight: 23,
    color: COLORS.blue2,
  },
});
