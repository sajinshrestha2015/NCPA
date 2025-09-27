import React, { Component } from "react";
import { View, Text, Image } from "react-native";
import { FontedText } from "@metlife-one/fontedtext/src";

import * as assets from "@metlife-one/assets";

import style from "./BoxContainer.styles";

const UserIcon = require("../assets/agent.png");

const BoxContainer = ({
  title = "Learn more how to unlock this feature.",
  description = "Our experts are here to help you!.",
  feature = "Talk to Our Agent",
  onTouchableTextPress = () => {},
}) => {
  return (
    <View style={style.container}>
      <View style={{ flex: 1 }}>
        <Text style={style.title}>{title}</Text>
        <Text style={style.description}>{description}</Text>
        <Text onPress={onTouchableTextPress} style={style.featureText}>
          {feature}
        </Text>
      </View>
      <Image resizeMode="contain" source={UserIcon} style={style.userIcon} />
    </View>
  );
};

export default BoxContainer;
