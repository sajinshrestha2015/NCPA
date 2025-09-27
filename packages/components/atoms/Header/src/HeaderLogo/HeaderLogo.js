import React from "react";
import {
  Image,
  View,
  StatusBar,
} from "react-native";
import PropTypes from "prop-types";
import { bg} from "../../assets";
import { styles } from "./HeaderLogo.styles";

export const HeaderLogo = ({
  title = bg,
}) => {
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />
      <Image
        style={styles.title}
        source={title}
      />
    </View>
  );
};

HeaderLogo.propTypes = {
  title: PropTypes.any,
};
