import React from "react";
import { Text, View, StyleSheet, FlatList } from "react-native";
import { Accordian } from "@metlife-one/accordian";
import tncData from "./data/termsandcondition-data.json";
import { COLORS } from "@metlife-one/colors";
import { fontFamily, fontSizes } from "@metlife-one/assets";

const TandC = () => {
  return (
    <FlatList
      ListHeaderComponent={
        <View>
          <Text style={styles.content}>
            MetLife refers to American Life Insurance Company (MetLife) and its
            Parent Company, direct and indirect subsidiaries, associates,
            affiliates and or related companies.
          </Text>
        </View>
      }
      scrollsToTop
      data={tncData}
      keyExtractor={(item) => item.title}
      renderItem={({ item, index }) => (
        <View style={{ paddingBottom: index === tncData.length - 1 ? 75 : 0 }}>
          <Accordian title={item.title}>
            <Text style={styles.content}>{item.content}</Text>
          </Accordian>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    textAlign: "left",
    letterSpacing: -0.16,
    lineHeight: 23,
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: fontSizes.body,
    color: COLORS.darkestgray,
  },
});

export { TandC };
