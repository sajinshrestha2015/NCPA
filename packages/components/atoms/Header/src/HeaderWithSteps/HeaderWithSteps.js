import React, { useState } from "react";
import {
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
  StatusBar,
} from "react-native";
import PropTypes from "prop-types";
import { bg, back, close } from "../../assets";
import { styles } from "./HeaderWithSteps.styles";
import { ProgressBar } from "@metlife-one/progressbar/src";
import { percentage } from "../utils";

export const HeaderWithSteps = ({
  title = "Insert Title",
  currentStep = 1,
  finalStep = 4,
  showProgressBar = true,
  showBackButton = true,
  showCloseButton = true,
  onPressBack = () => {},
  onPressClose = () => {},
}) => {
  const [lines, setLines] = useState(1);
  return (
    <>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />
      <ImageBackground
        style={[styles.container, lines > 1 && styles.container2line]}
        source={bg}
      >
        <View style={styles.headerContainer}>
          <View style={styles.headerContentContainer}>
            {showBackButton && (
              <TouchableOpacity style={styles.iconLeft} onPress={onPressBack}>
                <Image style={styles.icon} source={back} />
              </TouchableOpacity>
            )}
            <Text>{null}</Text>
            {showCloseButton && (
              <TouchableOpacity style={styles.iconRight} onPress={onPressClose}>
                <Image style={styles.icon} source={close} />
              </TouchableOpacity>
            )}
          </View>
        </View>
        <View>
          <Text style={styles.step}>
            {currentStep}/{finalStep}
          </Text>
          <Text
            style={styles.title}
            numberOfLines={2}
            onTextLayout={(e) => setLines(e.nativeEvent.lines.length)}
          >
            {title}
          </Text>
        </View>
      </ImageBackground>
      {showProgressBar && (
        <ProgressBar percentage={percentage(currentStep, finalStep)} />
      )}
    </>
  );
};

HeaderWithSteps.propTypes = {
  title: PropTypes.string,
  currentStep: PropTypes.number,
  finalStep: PropTypes.number,
  showProgressBar: PropTypes.bool,
  showBackButton: PropTypes.bool,
  showCloseButton: PropTypes.bool,
  onPressBack: PropTypes.func,
  onPressClose: PropTypes.func,
};
