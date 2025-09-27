import { Text, View, Image, Dimensions } from "react-native";
import React, { useState, useEffect } from "react";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";
import styles from "./NoDataStyle";
import { noData } from "../assets";

/**
 * @function NoData design used  to show there is no data in screens.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const NoData = ({ customContainerStyle = {} }) => {
  return (
    <>
      <View style={[styles.container, customContainerStyle]}>
        <Image
          resizeMode="contain"
          source={noData}
          style={{ height: wp(23), width: wp(23) }}
        />
        <Text style={styles.styleTxt}>No Result Found</Text>
        <Text style={styles.styleTxt1}>
          We couldn’t find what you’re looking for.
        </Text>
      </View>
    </>
  );
};

export default NoData;
