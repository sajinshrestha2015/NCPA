import React from "react";
import { View, Image, Text, TouchableOpacity } from "react-native";

import { FontedText } from "@metlife-one/fontedtext";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";

import { style } from "./styles";
import { Logo } from "../../assets/icons/index";

const DashboardCard = ({ onLearnMorePress }) => {
  return (
    <TouchableOpacity onPress={onLearnMorePress} style={style.cardContainer}>
      <View style={style.container}>
        <Image resizeMode="contain" source={Logo} style={style.logoStyle} />
      </View>

      <View style={style.contentContainer}>
        <View>
          <FontedText
            text="What is"
            fontSize={19}
            customTextStyle={{ fontWeight: "bold", lineHeight: 24 }}
          />

          <FontedText
            fontFamily={assets.fontFamily.MetLifeCircular.Bold}
            text="360Health?"
            fontSize={19}
            customTextStyle={{ lineHeight: 24 }}
          />

          <FontedText
            fontFamily={assets.fontFamily.NotoSans.Regular}
            text="Learn how we protect and make life healthier."
            fontSize={14}
            customTextStyle={{ lineHeight: 18 }}
          />
        </View>

        <FontedText
          fontFamily={assets.fontFamily.NotoSans.Bold}
          text="Learn More"
          fontSize={14}
          color={COLORS.blue2}
          customTextStyle={{ lineHeight: 23 }}
          onTextPress={onLearnMorePress}
        />
      </View>
    </TouchableOpacity>
  );
};

export default DashboardCard;
