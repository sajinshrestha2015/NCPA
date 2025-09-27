import React from "react";
import { View } from "react-native";
import { Button } from "@metlife-one/button";
import style from "./HomeMedicineDeliveryInit.styles";
import { Registration } from "@metlife-one/registration";
const HomeMedicineDeliveryInitBottom = ({ title = "" }) => {
  return (
    <View style={style.bottomContainer}>
      <View style={style.bottomRowContainer}>
        <Button
          text="Register"
          style={style.registerButton}
          textStyle={style.textStyle}
        />
      </View>
      <View style={style.bottomRowContainer}>
        <Button text="Login" style={style.loginButton} />
      </View>
    </View>
  );
};

export default HomeMedicineDeliveryInitBottom;
