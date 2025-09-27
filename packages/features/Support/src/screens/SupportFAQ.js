import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";
import { LinkedList } from "../components/LinkedList";
import faqs from "../data/faq-data.json";

export const SupportFAQ = ({ navigation }) => {
  return (
    <>
      <HeaderInnerPage
        title="Frequently Asked Questions"
        showBackButton={true}
        onPressBack={() => navigation.goBack()}
        showCloseButton={false}
      />
      <ScrollView style={styles.container}>
        <LinkedList navigation={navigation} data={faqs} />
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
  },
});
