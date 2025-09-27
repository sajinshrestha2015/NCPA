import React from "react";
import { Text, View, Image, Pressable } from "react-native";
import { styles } from "../screens/Profile.styles";
import { COLORS } from "@metlife-one/colors";
import arrowRight from "../../assets/arrow/ChevronRight.png";

const ActionButtonComponent = ({
  textStyle,
  title,
  subtitle = false,
  rightComponent,
  divider,
  onPress,
}) => {
  return (
    <Pressable onPress={onPress}>
      <View style={[styles.componentStyle, { backgroundColor: COLORS.white }]}>
        <Text style={[styles.profileTextTitleStyle, textStyle]}>{title}</Text>
        {rightComponent ? (
          rightComponent
        ) : (
          <Image style={styles.icon} source={arrowRight} />
        )}
      </View>
      {subtitle && (
        <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
          <Text
            style={[
              styles.linkTextStyle,
              { fontWeight: "normal", padding: 4, fontSize: 12 },
            ]}
          >
            {subtitle}
          </Text>
        </View>
      )}
      {divider && <View style={styles.dividerStyle} />}
    </Pressable>
  );
};
export default ActionButtonComponent;
