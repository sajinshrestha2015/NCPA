import React, { memo, useState } from "react";
import { View, Text, Linking, Platform } from "react-native";
import { Button } from "@metlife-one/button";
import { CustomModal } from "@metlife-one/custommodal";
import style from "./Help.styles";

const Help = ({ showModal, clickHandler, backHandler }) => {
  const supportHandler = () => {
    let number = "";
    if (Platform.OS === "ios") {
      number = `telprompt:${"+977-1-5970166"}`;
    } else {
      number = `tel:${"+977-1-5970166"}`;
    }
    Linking.openURL(number);
  };
  return (
    <>
      <CustomModal
        showModal={showModal}
        clickHandler={clickHandler}
        backHandler={backHandler}
      >
        <View style={style.title}>
          <Text style={style.titleTxt}>Where can I find my Policy Number?</Text>
        </View>
        <View style={style.desc}>
          <Text style={style.descTxt}>
            You may find your policy number in the official policy document
            provided by MetLife in hard copy or electronic form. {"\n"} {"\n"}
            Alternatively, you may call our Customer Support to inquire about
            your policy number.
          </Text>
        </View>
        <View style={style.btnHolder}>
          <View style={style.btn}>
            <Button
              testId="callCustomerBtnID"
              accessibilityLabel="callCustomerBtnID"
              text="Call Customer Support"
              onPress={supportHandler}
              primary={true}
              whiteReversed={false}
            />
          </View>
          <View style={style.btn}>
            <Button
              testId="closeBtnID"
              accessibilityLabel="closeBtnID"
              text="Close"
              onPress={backHandler}
              primary={false}
              whiteReversed={false}
            />
          </View>
        </View>
      </CustomModal>
    </>
  );
};

export default Help;
