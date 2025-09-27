import React, { useState } from "react";
import { View, Pressable, Text, Image, ActivityIndicator } from "react-native";
import PropTypes from "prop-types";
import { location } from "../../assets";
import { styles } from "./MetLifeButton.styles";
import { LazyLoader } from "@metlife-one/lazyloader";
import { LazyLoading } from "@metlife-one/lazyloader/src/LazyLoader";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
export const MetLifeButton = ({
  loading = false,
  style,
  variant = "primary",
  size = "default",
  text = "Button Text",
  icon,
  isFullWidth = false,
  isDisabled = false,
  onPress = () => {},
  ...props
}) => {
  const [isPressing, setIsPressing] = useState(false);
  return (
    <Pressable
      {...props}
      style={[
        styles.buttonDefault,
        style,
        size === "medium" && styles.buttonMedium,
        variant === "primary" && styles.buttonPrimary,
        variant === "primary-reverse" && styles.buttonPrimaryReverse,
        variant === "secondary" && styles.buttonSecondary,
        variant === "secondary-reverse" && styles.buttonSecondaryReverse,
        variant === "link" && styles.buttonLink,
        isPressing && styles.buttonHover,
        isPressing &&
          variant === "secondary-reverse" &&
          styles.buttonPrimaryReverse,
        isPressing && variant === "link" && styles.buttonLink,
        isDisabled && styles.buttonDisabled,
        isFullWidth && styles.buttonFullWidth,
      ]}
      disabled={isDisabled}
      onPress={onPress}
      onPressIn={() => setIsPressing(true)}
      onPressOut={() => setIsPressing(false)}
    >
      <View style={styles.iconContainer}>
        {loading ? (
          <View style={{ paddingRight: wp(2) }}>
            <LazyLoading size={1.5}></LazyLoading>
          </View>
        ) : (
          <>
            {icon && (
              <Image
                style={[
                  styles.iconDefault,
                  variant === "primary" && styles.iconPrimary,
                  variant === "primary-reverse" && styles.iconPrimaryReverse,
                  variant === "secondary" && styles.iconSecondary,
                  variant === "secondary-reverse" &&
                    styles.iconSecondaryReverse,
                  variant === "link" && styles.iconSecondary,
                  isPressing && styles.iconHover,
                  isPressing &&
                    variant === "secondary" &&
                    styles.iconHoverSecondary,
                  isPressing &&
                    variant === "secondary-reverse" &&
                    styles.iconHoverSecondaryReverse,
                  isPressing && variant === "link" && styles.iconSecondary,
                  isDisabled && styles.iconDisabled,
                ]}
                source={icon ? icon : location}
              />
            )}
          </>
        )}

        <Text
          style={[
            styles.textDefault,
            variant === "primary" && styles.textPrimary,
            variant === "primary-reverse" && styles.textPrimaryReverse,
            variant === "secondary" && styles.textSecondary,
            variant === "secondary-reverse" && styles.textSecondaryReverse,
            variant === "link" && styles.textLink,
            isPressing && styles.textHover,
            isPressing &&
              variant === "secondary-reverse" &&
              styles.textPrimaryReverse,
            isPressing && variant === "link" && styles.textLink,
            isDisabled && styles.textDisabled,
          ]}
        >
          {text}
        </Text>
      </View>
    </Pressable>
  );
};

MetLifeButton.propTypes = {
  style: PropTypes.object,
  variant: PropTypes.oneOf([
    "primary",
    "secondary",
    "primary-reverse",
    "secondary-reverse",
    "link",
  ]),
  size: PropTypes.oneOf(["default", "medium"]),
  text: PropTypes.string,
  icon: PropTypes.any,
  isFullWidth: PropTypes.bool,
  isDisabled: PropTypes.bool,
  onPress: PropTypes.func,
};
