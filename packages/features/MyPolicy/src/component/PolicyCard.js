import React, { useState } from "react";
import {
  Text,
  TextInput,
  View,
} from "react-native";
import LinearGradient from 'react-native-linear-gradient';
import { COLORS } from "@metlife-one/colors";
import styles from "./PolicyCard.style";

const PolicyCard = ({ cardStyle, child, leftColor = [COLORS.dot3, COLORS.blue1] }) => {
  return (
    <View style={[styles.container, cardStyle]}>
        <LinearGradient colors={leftColor} style={styles.linearGradient}></LinearGradient>
        <View style={[styles.childContainer]}>
            {child}
        </View>
    </View>
  );
};

export default PolicyCard;
