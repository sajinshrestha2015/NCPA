import React from "react";
import PropTypes from "prop-types";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";

import Lock from "../../assets/icons/index";
import { style } from "./RightImageCard.styles";

const RightImageCard = ({
  customContainerStyle = {},
  cardTitle = "Card Title",
  description = "Description",
  onCustomEntryCardPress,
  image,
  lock = true,
  footerText,
  ...props
}) => {
  return (
    <TouchableOpacity
      // style={StyleSheet.flatten([
      //   style.cardContainer,
      //   { customContainerStyle },
      // ])}
      style={[style.cardContainer, customContainerStyle]}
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

          <Text style={style.descriptionStyle} numberOfLines={3}>
            {description}
          </Text>
        </View>

        {!lock && (
          <View style={style.eligibleContainer}>
            <View style={style.lockStyle}>
              <Image source={Lock} style={style.lockIcon} />
            </View>
            <Text style={style.descriptionStyle} numberOfLines={2}>
              Not Eligible
            </Text>
          </View>
        )}

        {footerText && (
          <View style={style.eligibleContainer}>
            <Text style={style.footerText} numberOfLines={2}>
              {footerText}
            </Text>
          </View>
        )}
      </View>

      <View style={style.mainIconWrapper}>
        <Image source={image} style={style.iconStyle} />
      </View>
    </TouchableOpacity>
  );
};

RightImageCard.propTypes = {
  customContainerStyle: PropTypes.object,
  cardTitle: PropTypes.string,
  description: PropTypes.string,
  onCustomEntryCardPress: PropTypes.func,
  icon: PropTypes.any,
  lock: PropTypes.bool,
  footerText: PropTypes.any,
};

export default RightImageCard;
