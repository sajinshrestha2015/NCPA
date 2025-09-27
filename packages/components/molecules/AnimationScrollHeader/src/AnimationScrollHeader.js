import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  Text,
  View,
  Image,
  ImageBackground,
  TouchableOpacity,
  Animated,
  SafeAreaView,
  Platform,
  Dimensions,
} from "react-native";
import PropTypes from "prop-types";
import LinearGradient from "react-native-linear-gradient";
import DeviceInfo from "react-native-device-info";

import { ValidationModal } from "@metlife-one/validationmodal";

import styles from "./AnimationScrollHeader.styles";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { background, BackWhite, CloseWhite } from "../assets";

const AnimationScrollHeader = ({
  onloadedComponent = (d) => {},
  handleImageHeight = (i) => {},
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
  scrolling,
  numberOfLines,
  alignTextOnScroll,
  currentLine,
  ...props
}) => {
  const screenWidth = Dimensions.get("window").width;

  const height = useRef(new Animated.Value(0)).current;

  const [isOpen, setIsOpen] = useState(false);
  const [textWidth, setTextWidth] = useState(0);
  const [textLineLength, setTextLineLenght] = useState(1);

  const [imageHeight, setImageHeight] = useState(1);
  const [hasNotch, setHasNotch] = useState(false);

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

  const handleLines = useCallback(async () => {
    onloadedComponent(textLineLength);
  }, [textLineLength]);

  useEffect(() => {
    handleLines();
  }, [handleLines]);

  const handleImage = useCallback(async () => {
    handleImageHeight(imageHeight);
  }, [imageHeight]);

  useEffect(() => {
    handleImage();
  }, [handleImage]);

  const checkNotch = () => {
    const hasNotch = DeviceInfo.hasNotch();
    if (hasNotch) {
      setHasNotch(translateUpperHeader);
    } else {
      setHasNotch(false);
    }
  };

  useEffect(() => {
    checkNotch();
  }, []);

  // animation interploation functions to handle animation during scroll

  // page indicator animation
  const translateUpperHeader = {
    transform: [
      {
        translateX: scrolling.interpolate({
          inputRange: [0, 100],
          outputRange: [0, screenWidth / 2 - wp(7)],
          extrapolate: "clamp",
        }),
      },
      {
        translateY: scrolling.interpolate({
          inputRange: [0, 100],
          outputRange: [
            0,
            Platform.OS === "android" ? 15 : hasNotch ? hp(2.5) : hp(1),
          ],
          extrapolate: "clamp",
        }),
      },
    ],
  };

  // page title animation
  const translateLowerHeader = {
    transform: [
      {
        translateX: scrolling.interpolate({
          inputRange: [0, 100],
          outputRange: [0, screenWidth / 1.9 - wp(7) - textWidth / 2],
          extrapolate: "clamp",
        }),
      },
      {
        translateY: scrolling.interpolate({
          inputRange: [0, 100],
          outputRange: [
            0,
            Platform.OS === "android" ? 5 : hasNotch ? hp(1.5) : hp(0),
          ],
          extrapolate: "clamp",
        }),
      },
      {
        scale: scrolling.interpolate({
          inputRange: [0, 100],
          outputRange: [1, Platform.OS === "ios" ? 0.63 : 0.63],
          extrapolate: "clamp",
        }),
      },
    ],
  };

  const scrollViewTransform = {
    transform: [
      {
        translateY: scrolling.interpolate({
          inputRange: [0, 100],
          outputRange: [0, -imageHeight / 2.5],
          extrapolate: "clamp",
        }),
      },
    ],
  };

  const iconTransform = {
    transform: [
      {
        translateY: scrolling.interpolate({
          inputRange: [0, 100],
          outputRange: [0, imageHeight / 2.5],
          extrapolate: "clamp",
        }),
      },
    ],
  };

  const onLayout = (event) => {
    const { width } = event.nativeEvent.layout;
    setTextWidth(width);
  };

  const onImageLayout = (event) => {
    const { height } = event.nativeEvent.layout;
    setImageHeight(height);
  };

  const headerScrollHeight = height.interpolate({
    inputRange: [0, 100],
    outputRange: [100, -imageHeight / 2.5],
    extrapolate: "clamp",
  });

  return (
    <>
      <Animated.View
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          zIndex: 1,
          height: headerScrollHeight,
        }}
      >
        <Animated.View style={[scrollViewTransform]} {...props}>
          <ImageBackground
            onLayout={onImageLayout}
            resizeMethod="resize"
            source={background}
            style={[styles.headerView]}
          >
            <View style={[styles[`header_wraper_${headerType}`]]}>
              <SafeAreaView style={{ padding: 5 }}>
                <Animated.View style={iconTransform}>
                  <View style={styles.styleHeader}>
                    {showBackBtn && (
                      <TouchableOpacity
                        style={{ width: wp(5.5), height: hp(5.5) }}
                        testID="back-btn"
                        accessibilityLabel="back-btn"
                        onPress={backHandler}
                      >
                        <Image
                          resizeMode="contain"
                          source={BackWhite}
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
                              source={CloseWhite}
                              style={styles.headerIcon}
                            />
                          </TouchableOpacity>
                        ) : (
                          <View />
                        )}
                      </View>
                    )}
                  </View>
                </Animated.View>
              </SafeAreaView>
            </View>

            <View style={styles.container}>
              {isProgressBar && (
                <Animated.Text
                  accessibilityLabel={"animationScrollHeader-counter-text"}
                  testID={"animationScrollHeader-counter-text"}
                  style={[styles.headerTxt1, translateUpperHeader]}
                >
                  {initial} / {final}
                </Animated.Text>
              )}
              {defaultNav ? (
                <Text style={styles.headerTxt}>{title}</Text>
              ) : (
                <>
                  {Platform.OS === "ios" && (
                    <>
                      <Animated.Text>
                        <View
                          style={{}}
                          onLayout={onLayout}
                          key={numberOfLines}
                        >
                          <Animated.Text
                            accessibilityLabel={
                              "animationScrollHeader-title-text"
                            }
                            testID={"animationScrollHeader-title-text"}
                            onTextLayout={({ nativeEvent: { lines } }) =>
                              setTextLineLenght(lines?.length)
                            }
                            currentLine={textLineLength}
                            numberOfLines={numberOfLines}
                            style={[
                              styles.headerTxt2,
                              {
                                marginTop: isProgressBar ? 10 : 14,
                                //backgroundColor: "red",
                              },
                              translateLowerHeader,
                            ]}
                          >
                            {subTitle}
                          </Animated.Text>
                        </View>
                      </Animated.Text>
                    </>
                  )}

                  {Platform.OS === "android" && (
                    <>
                      <View
                        style={{
                          alignItems:
                            numberOfLines > 10 ? "center" : "flex-start",
                        }}
                      >
                        <Animated.Text
                          accessibilityLabel={
                            "animationScrollHeader-title-text"
                          }
                          testID={"animationScrollHeader-title-text"}
                          onTextLayout={({ nativeEvent: { lines } }) =>
                            setTextLineLenght(lines?.length)
                          }
                          onLayout={onLayout}
                          numberOfLines={numberOfLines}
                          style={[
                            styles.headerTxt2,
                            {
                              marginTop: isProgressBar ? 10 : 14,
                              // fontSize: fontSize,
                            },
                            translateLowerHeader,
                          ]}
                        >
                          {subTitle}
                        </Animated.Text>
                      </View>
                    </>
                  )}
                </>
              )}
            </View>
          </ImageBackground>
          {isProgressBar && (
            <Animated.View
              style={[{ zIndex: 999, backgroundColor: "#F2F2F2" }]}
            >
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
            </Animated.View>
          )}
        </Animated.View>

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
      </Animated.View>
    </>
  );
};

AnimationScrollHeader.propTypes = {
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

export default AnimationScrollHeader;
