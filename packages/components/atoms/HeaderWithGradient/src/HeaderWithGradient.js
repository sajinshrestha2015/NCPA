import React from "react";
import {
  Image,
  // SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import { Back } from "../assets";
import { styles } from "./HeaderWithGradient.styles";

const HeaderWithGradient = ({
  title = "Text",
  onBackButtonPress,
  customContainerStyle = {},
  source = Back,
  styleTitleTxt = {},
  ...props
}) => {
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient
      colors={[
        "rgba(0, 0, 0, 0.8)",
        "rgba(0, 0, 0, 0.6)",
        "rgba(0, 0, 0, 0.4)",
        "rgba(0, 0, 0, 0)",
      ]}
      style={[
        styles.imageShadeStyle,
        customContainerStyle,
        // { paddingBottom: 20 },
      ]}
      {...props}
    >
      <View style={{ paddingTop: insets?.top || wp(4) }}>
        <View style={styles.flexDirectionRow}>
          <TouchableOpacity
            style={styles.backButtonStyle}
            onPress={onBackButtonPress}
          >
            <Image
              testID="headerWithGradient-back-btn"
              accessibilityLabel="headerWithGradient-back-btn"
              source={source}
              style={styles.backIcon}
            />
          </TouchableOpacity>
          <View style={styles.textContainer}>
            <Text numberOfLines={1} style={[styles.titleText, styleTitleTxt]}>
              {title}
            </Text>
          </View>
          <View style={{ flex: 0.2 }} />
        </View>
      </View>
    </LinearGradient>
  );
};
export default HeaderWithGradient;
