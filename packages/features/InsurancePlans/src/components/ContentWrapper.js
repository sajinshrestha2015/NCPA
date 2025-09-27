import React from "react";
import { ScrollView } from "react-native";

const ContentWrapper = ({ children }) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        justifyContent: "flex-start",
        alignItems: "flex-start",
      }}
    >
      {children}
    </ScrollView>
  );
};

export { ContentWrapper };
