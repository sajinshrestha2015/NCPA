import React, { useState, useEffect, useContext } from "react";
import { Text, View, ScrollView, Image, TouchableOpacity } from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";
import { CustomInput } from "@metlife-one/custominput";
import { MetLifeButton } from "@metlife-one/button";
import styles from "./Dummy.style";

const DummyPolicy = ({ navigation, token = "" }) => {
  const [userID, setUserID] = useState("");

  return (
    <>
      <HeaderInnerPage
        title="My Policy"
        onPressBack={() => navigation.goBack()}
      />
      <ScrollView>
        <View style={[styles.bodyContainer]}>
          <CustomInput
            testId="userName"
            accessibilityLabel="userName"
            placeHolder={"number"}
            value={userID}
            setValue={setUserID}
            secureTextEntry={false}
            disabled={false}
            // errMsg={isErr}
          />
          <MetLifeButton
            isFullWidth
            testId="subumitBtn"
            accessibilityLabel="subumitBtn"
            text="Submit"
            onPress={() => {
              navigation.navigate("MyPolicyList", userID);
            }}
            primary={true}
          />
        </View>
      </ScrollView>
    </>
  );
};

export { DummyPolicy };
