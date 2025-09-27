import React, { useRef } from "react";
import { Animated, View, FlatList, Dimensions } from "react-native";
import PropTypes from "prop-types";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import * as assets from "@metlife-one/assets";
import { Button } from "@metlife-one/button";
import { FontedText } from "@metlife-one/fontedtext";
import { DotPaginator } from "@metlife-one/dotpaginator";

import { styles } from "./OnboardingSwipeView.styles";

const OnboardingSwipeView = ({
  data = [],
  currentIndex = 0,
  onBackPress,
  onNextPress,
  buttonText = "Text",
  onButtonPress,
  flatListref = null,
  hasBookNow = true,
  onDonePress,
  ...props
}) => {
  const insets = useSafeAreaInsets();

  const scrollX = useRef(new Animated.Value(0)).current;

  return (
    <>
      <FlatList
        testID="onBoardingSwipeView-flatlist"
        accessibilityLabel="onBoardingSwipeView-flatlist"
        ref={flatListref}
        horizontal
        style={styles.listContainer}
        showsHorizontalScrollIndicator={false}
        pagingEnabled={true}
        data={data}
        getItemLayout={(data, index) => ({
          length: Dimensions.get("screen").width,
          offset: Dimensions.get("screen").width * index,
          index,
        })}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          {
            useNativeDriver: false,
          }
        )}
        {...props}
      />
      <View style={styles.navigationContainer}>
        <View
          style={[
            styles.nestedContainer,
            {
              paddingBottom: insets?.bottom || wp(8.5),
              flexDirection: hasBookNow ? undefined : "column-reverse",
            },
          ]}
        >
          <View style={styles.buttonContainer}>
            <View style={{ flex: 1 }}>
              {currentIndex > 0 && (
                <FontedText
                  testID="onBoardingSwipeView-back-btn"
                  accessibilityLabel="onBoardingSwipeView-back-btn"
                  text={"Back"}
                  color={assets?.white}
                  fontSize={wp(4)}
                  fontFamily={assets?.fontFamily?.NotoSans?.Bold}
                  customTextStyle={{ lineHeight: 23 }}
                  onPress={onBackPress}
                />
              )}
            </View>

            <DotPaginator data={data} scrollX={scrollX} />

            <View
              style={{
                flex: 1,
                alignItems: "flex-end",
              }}
            >
              {currentIndex < data?.length - 1 ? (
                <FontedText
                  testID="onBoardingSwipeView-next-btn"
                  accessibilityLabel="onBoardingSwipeView-next-btn"
                  text={"Next"}
                  color={assets?.white}
                  fontSize={wp(4)}
                  fontFamily={assets?.fontFamily?.NotoSans?.Bold}
                  customTextStyle={{ lineHeight: 23 }}
                  onPress={onNextPress}
                />
              ) : !hasBookNow ? (
                <FontedText
                  // testID="onBoardingSwipeView-next-btn"
                  accessibilityLabel="onBoardingSwipeView-next-btn"
                  text={"Begin"}
                  color={assets?.white}
                  fontSize={wp(4)}
                  fontFamily={assets?.fontFamily?.NotoSans?.Bold}
                  customTextStyle={{ lineHeight: 23 }}
                  onPress={onDonePress}
                />
              ) : null}
            </View>
          </View>

          {hasBookNow && (
            <View>
              <Button
                testID="onBoardingSwipeView-btn"
                accessibilityLabel="onBoardingSwipeView-btn"
                text={buttonText}
                onPress={onButtonPress}
                primary={false}
                whiteReversed={false}
              />
            </View>
          )}
        </View>
      </View>
    </>
  );
};

OnboardingSwipeView.propTypes = {
  data: PropTypes.array,
  currentIndex: PropTypes.number,
  onBackPress: PropTypes.func,
  onNextPress: PropTypes.func,
  buttonText: PropTypes.string,
  onButtonPress: PropTypes.func,
  flatListref: PropTypes.any,
};

export default OnboardingSwipeView;
