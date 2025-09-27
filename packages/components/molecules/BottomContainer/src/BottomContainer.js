import React from "react";
import { View } from "react-native";
import { Button } from "@metlife-one/button";
import style from "./BottomContainer.styles";

const BottomContainer = ({
  customContainerStyle,
  styleBtn,
  buttonGroups = [
    {
      title: "Login",
      onPress: () => {
        __DEV__ && console.log("onPress");
      },
      // customStyle: { backgroundColor: "#0f0" },
      customTextStyle: { color: "#000" },
    },
  ],
}) => {
  return (
    <View style={[style.container, customContainerStyle]}>
      {buttonGroups.map((item, index) => {
        return (
          <View
            key={"btnGroup" + index}
            style={{ width: buttonGroups.length > 1 ? "45%" : "90%" }}
          >
            <Button
              style={[styleBtn]}
              primary={item?.primary || false}
              // textStyle={[style.textStyle, { ...item?.customTextStyle }]}
              // style={[style.registerButton, { ...item?.customStyle }]}
              text={item?.title}
              onPress={item?.onPress}
            />
          </View>
        );
      })}
    </View>
  );
};

export default BottomContainer;
