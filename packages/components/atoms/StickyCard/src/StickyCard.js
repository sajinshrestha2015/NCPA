import React from "react";
import { View, Text } from "react-native";
import PropTypes from "prop-types";
import DropShadow from "react-native-drop-shadow";
import { widthPercentageToDP } from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

import { styles } from "./StickyCard.styles";

const StickyCard = ({
  text = "Sticky card",
  testID = "stickyCard1",
  value = "Sticky value",
  subText,
  strikeThroughValue,
  onPress,
  ...props
}) => {
  return (
    <DropShadow
      style={{
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: -5,
        },
        shadowOpacity: 0.1,
        shadowRadius: 5,
      }}
    >
      <View
        style={{
          backgroundColor: "white",
          paddingHorizontal: widthPercentageToDP(4),
        }}
      >
        <View style={styles.BottomMargins} {...props}>
          <View style={styles.BottomView1}>
            <Text style={styles.BottomTxt}>{text}</Text>
            
            {subText && (
              <Text
                style={[
                  styles.BottomTxt,
                  {
                    fontSize: assets.fontSizes.labels,
                    color: assets.textColor,
                  },
                ]}
              >
                {subText}
              </Text>
            )}
          </View>
          <View style={styles.BottomView2}>
            <Text numberOfLines={3} style={styles.BottomTxt1}>
              {value}
            </Text>
            {strikeThroughValue && (
              <Text numberOfLines={3} style={styles.lineThroughText}>
                {value}
              </Text>
            )}
          </View>
        </View>
      </View>
    </DropShadow>
  );
};

StickyCard.propTypes = {
  text: PropTypes.string,
  onPress: PropTypes.func,
  value: PropTypes.string,
};

export default StickyCard;
