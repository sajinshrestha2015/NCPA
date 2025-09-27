import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { COLORS } from "@metlife-one/colors";
import { fontFamily, fontSizes } from "@metlife-one/assets";
import { Input } from "@metlife-one/input";
import PropTypes from "prop-types";
import LinearGradient from "react-native-linear-gradient";
import { CheckBox } from "@metlife-one/checkbox";

const TextInfoCardWithCheckbox = ({
  title = "title prop",
  description = "description prop Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  cta = "cta prop",
  label = "label prop",
  inputDesc = "input desc prop",
  ctaPress = () => {
    __DEV__ && console.log("ctaPress prop");
  },
  customContainerStyle = {},
  children,
  lines = 4,
  onCheck = () => {},
  unCheck = () => {},
  value,
}) => {
  const [checked, setChecked] = useState(false);
  return (
    <View style={[styles.containerCard, customContainerStyle]}>
      <LinearGradient
        colors={[COLORS.dot3, COLORS.blue1]}
        style={styles.linearGradient}
      ></LinearGradient>
      <View
        style={[
          styles.childContainer,
          {
            backgroundColor: checked === false ? COLORS.white : COLORS.selected,
            borderColor: checked === false ? null : COLORS.blue2,
            borderTopWidth: checked === false ? null : 2,
            borderRightWidth: checked === false ? null : 2,
            borderBottomWidth: checked === false ? null : 2,
          },
        ]}
      >
        <View style={{ flex: 1 }}>
          <CheckBox
            disabled={false}
            checked={checked}
            required={false}
            onClick={() => {
              if (checked === false) {
                setChecked(true);
                onCheck({ title, value });
              }
              if (checked === true) {
                setChecked(false);
                unCheck({ title, value });
              }
            }}
            embedStyle={{ alignItems: "flex-start" }}
          >
            <Text
              style={{
                fontFamily: fontFamily.MetLifeCircular.Bold,
                fontSize: fontSizes.body,
                color: COLORS.darkestgray,
                letterSpacing: -0.16,
                lineHeight: 20,
              }}
            >
              {title}
            </Text>
            <Text
              numberOfLines={lines}
              style={{
                fontFamily: fontFamily.NotoSans.Regular,
                letterSpacing: 0,
                lineHeight: 19,
              }}
            >
              {description}
            </Text>
            <TouchableOpacity onPress={ctaPress}>
              <Text
                style={{
                  color: COLORS.blue2,
                  letterSpacing: 0,
                  lineHeight: 24,
                  fontSize: fontSizes.secondary,
                  fontFamily: fontFamily.NotoSans.Bold,
                }}
              >
                {cta}
              </Text>
            </TouchableOpacity>
          </CheckBox>
        </View>
        <View style={{}}>
          {children ? (
            <View style={{ flex: 1 }}>{children}</View>
          ) : (
            <Input label={label} description={inputDesc}></Input>
          )}
        </View>
      </View>
    </View>
  );
};

TextInfoCardWithCheckbox.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  ctaPress: PropTypes.func,
  inputDesc: PropTypes.string,
  label: PropTypes.string,
  cta: PropTypes.string,
};

const styles = StyleSheet.create({
  containerCard: {
    padding: 8,
    paddingStart: -5,
    display: "flex",
    flexDirection: "row",
  },
  childContainer: {
    backgroundColor: COLORS.white,
    borderTopEndRadius: 8,
    borderBottomEndRadius: 8,
    shadowColor: "#0000001A",
    shadowOpacity: 2,
    shadowRadius: 5,
    justifyContent: "center",
    paddingVertical: 21,
    paddingHorizontal: 15,
    flex: 1,
  },
  linearGradient: {
    borderBottomLeftRadius: 8,
    borderTopLeftRadius: 8,

    width: 8,
  },
  numOfPolicies: {
    paddingTop: 10,
    fontSize: 19,
    fontFamily: fontFamily.MetLifeCircular.Bold,
    color: COLORS.darkestgray,
  },
});

export { TextInfoCardWithCheckbox };
