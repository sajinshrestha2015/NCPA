import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import {
  ImageBackground,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  Image,
  ScrollView,
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

import { Back } from "../assets";
import { HeaderWithGradient } from "@metlife-one/headerwithgradient";
import { styles } from "./OnboardingCard.styles";

const OnboardingCard = ({
  source = Back,
  title = "Text",
  onBackButtonPress,
  contentTitle = "",
  description = "",
  customContainerStyle = {},
  styleTitleTxt = {},
  showSubTxt = false,
  subTxt = "",
  ...props
}) => {
  const [isScrollEnabled, setScrollEnabled] = useState(true);

  const [viewHeight, setViewHeight] = useState(0);

  const [scrollViewHeight, setScrollViewHeight] = useState();

  const handleLayout = (event) => {
    const { height } = event.nativeEvent.layout;
    setViewHeight(height);
  };

  const scrollviewHandleLayout = (event) => {
    const { height } = event.nativeEvent.layout;
    setScrollViewHeight(height);
  };

  useEffect(() => {
    if (viewHeight <= scrollViewHeight) {
      setScrollEnabled(false);
    } else {
      setScrollEnabled(true);
    }
  }, []);
  return (
    <View style={[styles.mainContainer, { customContainerStyle }]} {...props}>
      <ImageBackground source={source} style={styles.imageContainer}>
        <HeaderWithGradient
          onBackButtonPress={onBackButtonPress}
          title={title}
          source={Back}
          styleTitleTxt={styleTitleTxt}
        ></HeaderWithGradient>
      </ImageBackground>

      <View style={styles.contentContainer}>
        <ScrollView
          scrollEnabled={isScrollEnabled}
          onLayout={scrollviewHandleLayout}
          showsVerticalScrollIndicator={false}
        >
          <View
            onLayout={handleLayout}
            style={{
              paddingTop: description === "" ? wp(22) : wp(10),
            }}
          >
            <Text
              style={[
                // assets?.fontStyles?.h2,
                styles.textStyle,
                {
                  fontSize: wp(6),
                  fontFamily: assets.fontFamily.MetLifeCircular.Bold,
                },
              ]}
            >
              {contentTitle}
            </Text>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
              }}
            >
              <Text
                style={[
                  // assets?.fontStyles?.body,
                  {
                    marginTop: wp(3),
                    fontSize: wp(4),
                    fontFamily: assets.fontFamily.NotoSans.Regular,
                  },
                  styles.textStyle,
                ]}
                //  numberOfLines={4}
              >
                {description}
              </Text>
            </View>

            {showSubTxt && <Text style={styles.subTxt}>{subTxt}</Text>}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

OnboardingCard.propTypes = {
  source: PropTypes.any,
  title: PropTypes.string,
  onBackButtonPress: PropTypes.func,
  contentTitle: PropTypes.string,
  description: PropTypes.any,
  customContainerStyle: PropTypes.object,
};

export default OnboardingCard;
