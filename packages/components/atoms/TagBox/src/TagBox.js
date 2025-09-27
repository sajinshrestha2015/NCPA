import React from "react";
import { TouchableOpacity, Image, View, Text } from "react-native";
import PropTypes from "prop-types";

import { style } from "./TagBox.styles";

const TagBox = ({
  text = "Tag box",
  testID = "tagBox1",
  onPress,
  ...props
}) => {
  return (
    <View style={style.container} {...props}>
      <Text style={style.textStyle} numberOfLines={1}>
        {text}
      </Text>

      <TouchableOpacity
        testID="tagBox1"
        accessibilityLabel="tagBox1"
        onPress={onPress}
      >
        <Image
          source={require("../assets/cancel.png")}
          style={style.crossIcon}
        />
      </TouchableOpacity>
    </View>
  );
};

TagBox.propTypes = {
  text: PropTypes.string,
  onPress: PropTypes.func,
};

export default TagBox;
