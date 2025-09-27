import React from "react";
import PropTypes from "prop-types";
import { View, StyleSheet } from "react-native";
import { COLORS } from "@metlife-one/colors";

const CardBG = ({
  customContainerStyle = {},
  onCustomEntryCardPress,
  children,
  ...props
}) => {
  return (
    <View
      style={[style.cardContainer, customContainerStyle]}
      onPress={onCustomEntryCardPress}
      {...props}
    >
      {typeof children === "function"
        ? children.map((child, i) => child)
        : children}
    </View>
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
});

CardBG.propTypes = {
  customContainerStyle: PropTypes.object,
  onCustomEntryCardPress: PropTypes.func,
  children: PropTypes.any,
};

export { CardBG };
