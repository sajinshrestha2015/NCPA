import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import { fontFamily, fontSizes } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors";
import PropTypes from "prop-types";

const { width } = Dimensions.get("window");

/**
 * @function CarouselCard used to pass multiple cards horizontally
 * @param {Object} props
 * @returns {JSX.Element}
 */

const CarouselCard = ({
  children,
  title = "Title Here",
  button,
  clickHandler,
}) => {
  return (
    <View style={styles.carouselContainer}>
      <View style={styles.titleContainer}>
        <Text style={styles.carouselTitle}>{title}</Text>
        {button && (
          <TouchableOpacity onPress={clickHandler}>
            <Text style={styles.button}>{button}</Text>
          </TouchableOpacity>
        )}
      </View>
      <ScrollView
        horizontal={true}
        decelerationRate={"normal"}
        bounces={true}
        showsHorizontalScrollIndicator={false}
        centerContent
      >
        {children}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  carouselContainer: {
    marginVertical: 10,
  },
  carouselTitle: {
    color: COLORS.darkestgray,
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: fontSizes.h3,
    lineHeight: 24,
    letterSpacing: 0,
    marginBottom: 10,
  },
  titleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    paddingLeft: 16,
  },
  button: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: fontSizes.secondary,
    color: COLORS.blue2,
    lineHeight: 19,
    letterSpacing: 0,
    paddingRight: 16,
  },
});

CarouselCard.propTypes = {
  children: PropTypes.any,
  title: PropTypes.string,
  clickHandler: PropTypes.func,
  button: PropTypes.any,
};

export default CarouselCard;
