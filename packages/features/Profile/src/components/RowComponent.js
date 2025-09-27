import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "../screens/Profile.styles";


const RowComponent = ({ title, value, valueStyle, navigateName, navigation }) => {
  return (
    <View style={styles.rowComponentStyle}>
      <Text style={[styles.profileTextTitleStyle, styles.customRowWidth]}>
        {title}
      </Text>
      <TouchableOpacity activeOpacity={0.8}
        style={{ flex: 1 }}
        onPress={navigateName
          ? () => navigation.navigate(navigateName, { page: 1 })
          : () => { }}>
        <Text style={[styles.profileTextStyle, valueStyle]}>{value}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default RowComponent;
