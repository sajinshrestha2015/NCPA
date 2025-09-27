import React from "react";
import { View, Text } from "react-native";
import { COLORS } from "@metlife-one/colors";
import { fontFamily, fontSizes } from "@metlife-one/assets";

export const UnorderedList = ({ texts }) => {
  return (
    <Column>
      {texts.map((t, index) => (
        <Row key={index}>
          <Column
            style={{
              transform: [{ scale: 1 }],
              marginRight: 10,
            }}
          >
            <Text
              style={{
                textAlign: "left",
                letterSpacing: -0.16,
                lineHeight: 23,
                fontFamily: fontFamily.NotoSans.Regular,
                fontSize: fontSizes.body,
                color: COLORS.darkestgray,
              }}
            >
              {"\u2022"}
            </Text>
          </Column>
          <Column style={{ flex: 1 }}>
            <Text
              style={{
                textAlign: "left",
                flexWrap: "wrap",
                color: COLORS.darkestgray,
                fontFamily: fontFamily.NotoSans.Regular,
                fontSize: fontSizes.body,
                letterSpacing: -0.16,
                lineHeight: 23,
                textAlign: "left",
              }}
            >
              {t}
            </Text>
          </Column>
        </Row>
      ))}
    </Column>
  );
};

const Column = ({ children, style }) => {
  return (
    <View style={[{ display: "flex", flexDirection: "column" }, style]}>
      {children}
    </View>
  );
};

const Row = ({ children, style }) => {
  return (
    <View
      style={[
        {
          display: "flex",
          flexDirection: "row",
          flex: 1,
          marginVertical: 5,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};
