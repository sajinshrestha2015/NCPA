import React, { useState } from "react";
import {
  Text,
  View,
  Image,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import PropTypes from "prop-types";
import LinearGradient from "react-native-linear-gradient";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";

import { ValidationModal } from "@metlife-one/validationmodal";

import closeWhite from "../assets/icons/close/CloseWhite.png";
import backWhite from "../assets/icons/back/BackWhite.png";
import appBackground from "../assets/background/AppBackground.png";
import styles from "./CustomHeader.styles";

const CustomHeader = ({
  defaultNav = false,
  title = "Text",
  subTitle = "subtitle",
  initial = 1,
  final = 6,
  backHandler,
  closeHandler = () => {
    __DEV__ && console.log("closeHandler");
  },
  showBackBtn = false,
  showCloseBtn = false,
  isProgressBar = true,
  headerType = "small",
  continueHandler = () => {},
  exitHandler = () => {},
  isNetworkIssue = false,
  onRetryPress,
  onCloseInternetPress,
  ...props
}) => {
  const [progressWidth, setProgressWidth] = useState(70);
  const initialValue = 70;

  const [isOpen, setIsOpen] = useState(false);

  const handleCLoseButton = () => {
    setIsOpen(true);
    closeHandler();
  };

  const handleContinueBtn = () => {
    setIsOpen(false);
    continueHandler();
  };

  const handleExitBtn = () => {
    setIsOpen(false);
    exitHandler();
  };

  return (
    <>
      <View style={styles.centered_view} {...props}>
        <ImageBackground
          resizeMethod="resize"
          source={appBackground}
          style={styles.headerView}
        >
          <View style={[styles[`header_wraper_${headerType}`]]}>
            <View style={styles.styleHeader}>
              {showBackBtn && (
                <TouchableOpacity
                  testID="back-btn"
                  accessibilityLabel="back-btn"
                  onPress={backHandler}
                >
                  <Image
                    resizeMode="contain"
                    source={backWhite}
                    style={styles.headerIcon}
                  />
                </TouchableOpacity>
              )}

              {isProgressBar && (
                <View>
                  {showCloseBtn ? (
                    <TouchableOpacity
                      testID="close-btn"
                      accessibilityLabel="close-btn"
                      onPress={handleCLoseButton}
                    >
                      <Image
                        resizeMode="contain"
                        source={closeWhite}
                        style={styles.headerIcon}
                      />
                    </TouchableOpacity>
                  ) : (
                    <View />
                  )}
                </View>
              )}
            </View>
          </View>

          {isProgressBar && (
            <View style={styles.container}>
              {isProgressBar && (
                <Text style={styles.headerTxt1}>
                  {initial} / {final}
                </Text>
              )}
              {defaultNav ? (
                <Text style={styles.headerTxt}>{title}</Text>
              ) : (
                <Text
                  style={[
                    styles.headerTxt2,
                    { marginTop: isProgressBar ? 10 : 14 },
                  ]}
                >
                  {subTitle}
                </Text>
              )}
            </View>
          )}
        </ImageBackground>

        {isProgressBar && (
          <View style={{ backgroundColor: "#F2F2F2" }}>
            <LinearGradient
              start={{ x: 0.0, y: 0.25 }}
              end={{ x: 0.9, y: 1.0 }}
              locations={[0.15, 0.85]}
              colors={["#4CA9A0", "#A4CE4E"]}
              style={{
                backgroundColor: "black",
                height: 13,
                width: ` ${(initial / final) * 100}%`,
              }}
            />
          </View>
        )}
      </View>

      <ValidationModal
        showModal={isOpen}
        clickHandler={handleContinueBtn}
        title="Are you sure you want to exit?"
        description="You will lose the data that you have entered."
        primaryButtonText="Continue"
        secondaryButtonText="Exit"
        onPrimaryButtonPress={handleContinueBtn}
        onSecondaryButtonPress={handleExitBtn}
      />

      <ValidationModal
        showModal={isNetworkIssue}
        clickHandler={onCloseInternetPress}
        title="No internet connection."
        description="Your internet connection was interrupted. Please connect to Wi-Fi or mobile data to continue."
        primaryButtonText="Retry"
        onPrimaryButtonPress={onRetryPress}
      />
    </>
  );
};

CustomHeader.propTypes = {
  title: PropTypes.string,
  subTitle: PropTypes.any,
  initial: PropTypes.number,
  final: PropTypes.number,
  backHandler: PropTypes.func,
  closeHandler: PropTypes.func,
  showBackBtn: PropTypes.bool,
  showCloseBtn: PropTypes.bool,
  isProgressBar: PropTypes.bool,
  headerType: PropTypes.string,
  continueHandler: PropTypes.func,
  exitHandler: PropTypes.func,
  onRetryPress: PropTypes.func,
};

export default CustomHeader;
