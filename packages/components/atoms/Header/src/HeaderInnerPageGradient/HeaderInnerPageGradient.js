import React from "react";
import { Image, Text, TouchableOpacity, View, StatusBar } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import PropTypes from "prop-types";
import { back, close } from "../../assets";
import { styles } from "./HeaderInnerPageGradient.styles";

export const HeaderInnerPageGradient = ({
  title = "Title",
  isInverted = false,
  showBackButton = true,
  showCloseButton = true,
  onPressBack = () => {},
  onPressClose = () => {},
}) => {
  const darkGradient = ["#000000B3", "#00000080", "#0000001D", "#00000000"];
  const lightGradient = ["#FFFFFFB3", "#FFFFFF80", "#FFFFFF1D", "#FFFFFF00"];
  return (
    <>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />
      <LinearGradient
        style={styles.gradientContainer}
        colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0)']}
        >
        <View style={styles.container}>
          <View style={styles.contentContainer}>
            {showBackButton && (
              <TouchableOpacity style={styles.iconLeft} onPress={onPressBack}>
                <Image
                  style={[styles.icon, isInverted && styles.iconInverted]}
                  source={back}
                />
              </TouchableOpacity>
            )}
            <Text style={[styles.title, isInverted && styles.titleInverted]}>
              {title}
            </Text>
            {showCloseButton && (
              <TouchableOpacity style={styles.iconRight} onPress={onPressClose}>
                <Image
                  style={[styles.icon, isInverted && styles.iconInverted]}
                  source={close}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </LinearGradient>
    </>
  );
};

HeaderInnerPageGradient.propTypes = {
  title: PropTypes.string,
  isInverted: PropTypes.bool,
  showBackButton: PropTypes.bool,
  showCloseButton: PropTypes.bool,
  onPressBack: PropTypes.func,
  onPressClose: PropTypes.func,
};
