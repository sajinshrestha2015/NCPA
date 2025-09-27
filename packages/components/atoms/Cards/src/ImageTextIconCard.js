import React from "react";
import PropTypes from "prop-types";
import { View, Text, TouchableOpacity, Image } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { StyleSheet } from "react-native";
import { COLORS } from "@metlife-one/colors";
import { fontFamily } from "@metlife-one/assets";

//Placeholder Image
import { IconPlaceholder, ImagePlaceholder } from "../assets";
/**
 * @function ImageTextIconCard design used to cards of services listed in the dashboard
 * @param {Object} props
 * @returns {JSX.Element}
 */
const ImageTextIconCard = ({
  ContainerStyle = {},
  cardTitle = "CardTitle prop",
  description = "description prop",
  onPress = () => __DEV__ && console.log("onPress prop"),
  icon = IconPlaceholder,
  footerText,
  ctaPress = () => __DEV__ && console.log("ctaPress prop"),
  image = ImagePlaceholder,
  customContainerStyle = {},
  ...props
}) => {
  return (
    <TouchableOpacity
      style={[styles.cardContainer, ContainerStyle, customContainerStyle]}
      onPress={onPress}
      {...props}
    >
      <View style={{ justifyContent: "center" }}>
        <Image source={image} style={styles.image} />
      </View>
      <LinearGradient
        colors={["#A4CE4E", "#0090DA", "#0090DA"]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        locations={[0, 0.6, 0.9]}
        angleCenter={{ x: 0.5, y: 0.5 }}
        useAngle={true}
        angle={270}
        style={[styles.linearGradient, {}]}
      ></LinearGradient>
      <View style={[styles.contentContainer, { flexGrow: 1 }]}>
        <View
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexDirection: "column",
            flexWrap: "nowrap",
            flex: 9,
          }}
        >
          <View style={styles.marginBottom}>
            <Text style={styles.cardTitleStyle}>{cardTitle}</Text>
          </View>

          <Text numberOfLines={2} style={styles.descriptionStyle}>
            {description}
          </Text>

          {footerText && (
            <TouchableOpacity
              style={styles.eligibleContainer}
              onPress={ctaPress}
            >
              <Text style={styles.footerText} numberOfLines={1}>
                {footerText}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.mainIconWrapper}>
          <Image source={icon} style={styles.iconStyle} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: 8,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    flexDirection: "column",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowColor: COLORS.darkgray,
    elevation: 3,
    display: "flex",
    overflow: "hidden",

    justifyContent: "center",
    flex: 1,
  },
  contentContainer: {
    justifyContent: "space-between",
    flexDirection: "row",
    paddingBottom: 15,
    paddingTop: 13,
    paddingLeft: 15,
    paddingRight: 15,
  },
  mainIconWrapper: {
    alignItems: "flex-end",
    flex: 1,
  },
  cardTitleStyle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    lineHeight: 24,
    color: COLORS.darkestgray,
  },
  descriptionStyle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 14,
    color: COLORS.darkestgray,
    flexWrap: "wrap",
    letterSpacing: 0,
    lineHeight: 19,
    flexGrow: 1,
  },
  iconStyle: {
    height: 30,
    width: 30,
  },
  eligibleContainer: {
    flexDirection: "row",
    marginTop: 15,
  },
  marginBottom: {
    marginBottom: 5,
  },
  footerText: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 14,
    color: COLORS.blue2,
  },
  image: {
    resizeMode: "cover",
    width: "100%",
  },
  linearGradient: {
    height: 7,
  },
});

ImageTextIconCard.propTypes = {
  ContainerStyle: PropTypes.object,
  cardTitle: PropTypes.string,
  description: PropTypes.string,
  onPress: PropTypes.func,
  icon: PropTypes.any,
  lock: PropTypes.bool,
  footerText: PropTypes.any,
  image: PropTypes.any,
};

export { ImageTextIconCard };
