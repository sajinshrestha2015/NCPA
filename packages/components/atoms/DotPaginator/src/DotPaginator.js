import React from "react";
import PropTypes from "prop-types";
import { View, Animated, Dimensions } from "react-native";

import { styles } from "./DotPaginator.styles";

const width = Dimensions.get("screen").width;

const DotPaginator = ({
  data = [],
  scrollX = new Animated.Value(0),
  customDotContainerStyle = {},
  customDotStyle = {},
  ...props
}) => {
  return (
    <View style={[styles.dotContainer, customDotContainerStyle]} {...props}>
      {data.map((_, index) => {
        const inputRange = [
          (index - 1) * width,
          index * width,
          (index + 1) * width,
        ];

        const dotWidth = scrollX.interpolate({
          inputRange,
          outputRange: [8, 8, 8],
          extrapolate: "clamp",
        });

        const backgroundColor = scrollX.interpolate({
          inputRange,
          outputRange: [
            "rgba(255,255,255, 0.5)",
            "rgba(255,255,255, 1)",
            "rgba(255,255,255, 0.5)",
          ],
          extrapolate: "clamp",
        });

        const dot = {
          width: dotWidth,
          backgroundColor,
        };

        return (
          <Animated.View
            key={`${index}`}
            style={[styles.dotStyle, dot, customDotStyle]}
          />
        );
      })}
    </View>
  );
};

DotPaginator.propTypes = {
  data: PropTypes.array,
  scrollX: PropTypes.instanceOf(Animated.Value),
  customDotContainerStyle: PropTypes.object,
  customDotStyle: PropTypes.object,
};

export default DotPaginator;
