import React, { useState } from "react";
import { View, Text, Pressable, Image } from "react-native";
import { styles } from "./Shortcut.styles";

export const Shortcut = ({ style, source, onPress, title }) => {
  const [isPressing, setIsPressing] = useState(false);
  return (
    <View style={[style, styles.mainContainer]}>
      <Pressable
        testID="Shortcut"
        accessibilityLabel="Shortcut"
        style={[styles.container, isPressing && styles.containerPress]}
        onPress={onPress}
        onPressIn={() => setIsPressing(true)}
        onPressOut={() => setIsPressing(false)}
      >
        <Image style={styles.image} source={source} />
      </Pressable>
      <View style={styles.textContainer}>
        <Text style={styles.text}>{title}</Text>
      </View>
    </View>
  );
};
