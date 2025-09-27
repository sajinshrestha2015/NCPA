import React from "react";
import { StatusBar as NativeStatusBar } from "react-native";

const StatusBar = () => {
  return (
    <NativeStatusBar
      backgroundColor="transparent"
      translucent={true}
      barStyle="light-content"
    ></NativeStatusBar>
  );
};

export default StatusBar;
