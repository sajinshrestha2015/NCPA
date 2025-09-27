import React, { useState } from "react";
import PropTypes from "prop-types";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { COLORS } from "@metlife-one/colors";
import { fontFamily } from "@metlife-one/assets";

//Placeholder Image
import { IconPlaceholder } from "../assets";

const TextIconCardWithCTABorder = ({
  customContainerStyle = {},
  cardTitle = "cardTitle prop",
  description = "description prop",
  onCustomEntryCardPress = () =>
    __DEV__ && console.log("onCustomEntryCardPress prop"),
  footerText,
  icon = IconPlaceholder,
  ...props
}) => {
  const [selected, setSelected] = useState(false);
  return (
    <TouchableOpacity
      style={[
        style.cardContainer,
        customContainerStyle,
        {
          backgroundColor: selected === true ? COLORS.selected : COLORS.white,
          borderColor: COLORS.blue2,
          borderWidth: 2,
        },
      ]}
      onPressIn={() => setSelected(true)}
      onPressOut={() => setSelected(false)}
      onPress={onCustomEntryCardPress}
      {...props}
    >
      <View style={style.contentContainer}>
        <View>
          <View style={style.marginBottom}>
            <Text style={style.cardTitleStyle} numberOfLines={2}>
              {cardTitle}
            </Text>
          </View>

          <Text style={style.descriptionStyle} numberOfLines={2}>
            {description}
          </Text>
        </View>

        {footerText && (
          <View style={style.eligibleContainer}>
            <Text style={style.footerText} numberOfLines={2}>
              {footerText}
            </Text>
          </View>
        )}
      </View>

      <View style={style.mainIconWrapper}>
        <Image source={icon} style={style.iconStyle} />
      </View>
    </TouchableOpacity>
  );
};

const style = StyleSheet.create({
  cardContainer: {
    borderRadius: 8,
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 8,
    flexDirection: "row",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowColor: COLORS.darkgray,
    elevation: 3,
  },
  contentContainer: {
    flex: 4 / 5,
    justifyContent: "space-between",
  },
  mainIconWrapper: {
    flex: 1 / 5,
    alignItems: "flex-end",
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
    paddingRight: 5,
  },
  iconStyle: {
    height: 32,
    width: 32,
  },
  eligibleContainer: {
    flexDirection: "row",
    marginTop: 15,
  },
  lockStyle: {
    height: 18.5,
    width: 18.5,
    backgroundColor: COLORS.darkestgray,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  lockIcon: {
    height: 11,
    width: 8,
    resizeMode: "contain",
  },
  marginBottom: {
    marginBottom: 5,
  },
  footerText: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 14,
    color: COLORS.blue2,
  },
});

TextIconCardWithCTABorder.propTypes = {
  customContainerStyle: PropTypes.object,
  cardTitle: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  onCustomEntryCardPress: PropTypes.func,
  footerText: PropTypes.any,
};

export { TextIconCardWithCTABorder };
