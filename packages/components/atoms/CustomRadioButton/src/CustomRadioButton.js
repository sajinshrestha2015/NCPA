import { View, Text, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import styles from "./CustomRadioButton.styles";

export const CustomRadioButton = ({ RadioInfo, title, isSelected }) => {
  const [Value, setValue] = useState("");
  return (
    <View
      testID="container"
      accessibilityLabel="container"
      style={styles.container}
    >
      <Text testID="title" accessibilityLabel="title" style={styles.text}>
        {title}
      </Text>
      <View
        testID="wrapper"
        accessibilityLabel="wrapper"
        style={styles.wrapper}
      >
        {RadioInfo.map((val) => (
          <View key={val} style={styles.contentWrapper}>
            <Text style={styles.contText}>{val}</Text>
            <TouchableOpacity
              style={!isSelected ? styles.outterErr : styles.outter}
              onPress={() => setValue(val)}
              testID={`ButtonID-${val}`}
              accessibilityLabel={`ButtonID-${val}`}
            >
              {Value === val && <View style={styles.inner} />}
            </TouchableOpacity>
          </View>
        ))}
      </View>
      {!isSelected && (
        <Text testID="err" accessibilityLabel="err" style={styles.errText}>
          A selection is required
        </Text>
      )}
    </View>
  );
};
