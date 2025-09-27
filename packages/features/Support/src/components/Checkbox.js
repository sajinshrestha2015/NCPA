import React, { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PropTypes from "prop-types";
import { COLORS } from "@metlife-one/colors/src";
import { check } from "../../assets";
import { fontFamily } from "@metlife-one/assets";

export const Checkbox = ({
  children,
  errMsg = "",
  onCheck = (isChecked) => {},
}) => {
  const [isChecked, setIsChecked] = useState(false);
  const [isPressing, setIsPressing] = useState(false);

  const handleCheck = () => {
    setIsChecked(!isChecked);
    onCheck(!isChecked);
  };
  return (
    <>
      <View style={styles.container}>
        <View
          style={[
            styles.checkboxDefault,
            isPressing && styles.checkboxPress,
            errMsg && styles.checkboxError,
          ]}
        >
          <TouchableOpacity
            style={styles.checkboxWrapper}
            onPressIn={() => setIsPressing(true)}
            onPressOut={() => setIsPressing(false)}
            onPress={handleCheck}
          >
            {isChecked && <Image source={check} />}
          </TouchableOpacity>
        </View>
        <View style={styles.children}>{children}</View>
      </View>
      {errMsg && <Text style={styles.errorText}>{errMsg}</Text>}
    </>
  );
};

Checkbox.propTypes = {
  children: PropTypes.node,
  errMsg: PropTypes.string,
  onCheck: PropTypes.func,
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    width: "100%",
  },
  children: {
    flex: 1,
    paddingLeft: 7,
  },
  checkboxWrapper: {
    width: 24,
    height: 24,
  },
  checkboxDefault: {
    alignItems: "center",
    justifyContent: "center",
    width: 24,
    height: 24,
    paddingRight: 2,
    marginTop: 2,
    borderColor: "#707070",
    borderWidth: 2,
    borderRadius: 6,
  },
  checkboxPress: {
    borderColor: COLORS.blue2,
    borderWidth: 3,
  },
  checkboxError: {
    borderColor: COLORS.red,
    borderWidth: 2,
  },
  errorText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.red,
    paddingTop: 2,
  },
});
