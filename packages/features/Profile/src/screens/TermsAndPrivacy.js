import React from "react";
import { View } from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";

const TermsAndPrivacy = ({ navigation, route }) => {
  const { title, body } = route.params ?? {};

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <HeaderInnerPage
        title={title}
        onPressBack={() => navigation.goBack()}
        showCloseButton={false}
      />
      {body}
    </View>
  );
};

export { TermsAndPrivacy };
