import React from "react";
import PropTypes from "prop-types";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";

import Lock from "../assets/lock.png";
import Group37616 from "../assets/Group37616/Group37616.png";
import { style } from "./EntryCard.styles";
/**
 * @function EntryCard design used to cards of services listed in the dashboard
 * @param {Object} props
 * @returns {JSX.Element}
 */
const EntryCard = ({
  customContainerStyle = {},
  cardTitle = "Card Title",
  description = "Description",
  onCustomEntryCardPress,
  icon = Lock,
  lock = false,
  footerText,
  showImg = false,
  image = Group37616,
  ...props
}) => {
  return (
    <TouchableOpacity
      // style={StyleSheet.flatten([
      //   style.cardContainer,
      //   { customContainerStyle },
      // ])}
      style={[
        style.cardContainer,
        { paddingRight: showImg ? 0 : 15, paddingVertical: showImg ? 0 : 15 },
        customContainerStyle,
      ]}
      onPress={onCustomEntryCardPress}
      {...props}
    >
      <View
        style={[style.contentContainer, { paddingVertical: showImg ? 15 : 0 }]}
      >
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

        {lock && (
          <View style={style.eligibleContainer}>
            <View style={style.lockStyle}>
              <Image source={Lock} style={style.lockIcon} />
            </View>
            <Text
              style={[style.descriptionStyle, { fontWeight: "bold" }]}
              numberOfLines={2}
            >
              Unlock Feature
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

      {showImg ? (
        <View style={style.imgView}>
          <Image resizeMode="contain" source={image} style={style.styleImage} />
        </View>
      ) : (
        <View style={style.mainIconWrapper}>
          <Image source={icon} style={style.iconStyle} />
        </View>
      )}
    </TouchableOpacity>
  );
};

EntryCard.propTypes = {
  customContainerStyle: PropTypes.object,
  cardTitle: PropTypes.string,
  description: PropTypes.string,
  onCustomEntryCardPress: PropTypes.func,
  icon: PropTypes.any,
  lock: PropTypes.bool,
  footerText: PropTypes.any,
};

export default EntryCard;
