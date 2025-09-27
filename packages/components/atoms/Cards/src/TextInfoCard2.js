import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import PropTypes from "prop-types";
import { COLORS } from "@metlife-one/colors";
import { fontFamily, fontSizes } from "@metlife-one/assets";
import LinearGradient from "react-native-linear-gradient";

const TextInfoCard2 = ({
  title = "title prop",
  description = "description/children prop + lines prop (can be functional)",
  cta = "cta prop , onPressCTA prop",
  onPressCTA,
  lines = 2,
  children,
  subtitle = "subtitle prop",
  subDesc = "subDesc prop",
  customContainerStyle = {},
}) => {
  return (
    <View style={[styles.containerCard, customContainerStyle]}>
      <LinearGradient
        colors={[COLORS.dot3, COLORS.blue1]}
        style={styles.linearGradient}
      ></LinearGradient>
      <View style={[styles.childContainer]}>
        <View>
          <Text
            style={{
              fontFamily: fontFamily.MetLifeCircular.Bold,
              fontSize: fontSizes.body,
              color: COLORS.darkestgray,
              letterSpacing: -0.16,
              lineHeight: 20,
            }}
          >
            {title}
          </Text>
          {typeof description === "string" && description ? (
            <Text
              numberOfLines={lines}
              style={{
                fontFamily: fontFamily.NotoSans.Regular,
                letterSpacing: 0,
                lineHeight: 19,
              }}
            >
              {description}
            </Text>
          ) : (
            <View>{!description ? children : description}</View>
          )}
        </View>
        <View style={{ marginVertical: 10 }}>
          <Text
            style={{
              fontFamily: fontFamily.NotoSans.Regular,
              fontSize: fontSizes.labels,
              color: COLORS.darkgray,
              letterSpacing: 0.24,
              lineHeight: 17,
            }}
          >
            {subtitle}
          </Text>
          <Text
            style={{
              fontFamily: fontFamily.NotoSans.SemiBold,
              color: COLORS.darkestgray,
              letterSpacing: -0.16,
              lineHeight: 23,
            }}
          >
            {subDesc}
          </Text>
        </View>
        {cta && (
          <TouchableOpacity onPress={onPressCTA}>
            <Text
              style={{
                color: COLORS.blue2,
                letterSpacing: 0,
                lineHeight: 24,
                fontSize: fontSizes.secondary,
                fontFamily: fontFamily.NotoSans.Bold,
              }}
            >
              {cta}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

TextInfoCard2.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.any,
  onPress: PropTypes.func,
  range: PropTypes.string,
};

export { TextInfoCard2 };

const styles = StyleSheet.create({
  containerCard: {
    display: "flex",
    flexDirection: "row",
  },
  childContainer: {
    backgroundColor: COLORS.white,
    borderTopEndRadius: 8,
    borderBottomEndRadius: 8,
    shadowColor: "#0000001A",
    shadowOpacity: 2,
    shadowRadius: 5,
    paddingVertical: 20,
    paddingHorizontal: 15,
    flex: 1,
    justifyContent: "space-between",
  },
  linearGradient: {
    borderBottomLeftRadius: 8,
    borderTopLeftRadius: 8,

    width: 8,
  },
  numOfPolicies: {
    paddingTop: 10,
    fontSize: 19,
    fontFamily: fontFamily.MetLifeCircular.Bold,
    color: COLORS.darkestgray,
  },
});
