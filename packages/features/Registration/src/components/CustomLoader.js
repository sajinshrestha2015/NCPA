import React from "react";
import { Dimensions, View } from "react-native";
import { Loader } from "@metlife-one/loader";

const { width, height } = Dimensions.get("window");

export const CustomLoader = () => {
  return (
    <View
      style={{
        position: "absolute",
        width,
        height: height - 120,
        zIndex: 10,
      }}
    >
      <Loader />
    </View>
  );
};
