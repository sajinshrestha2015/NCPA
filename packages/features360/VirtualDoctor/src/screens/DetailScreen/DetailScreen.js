import { Text, View, SafeAreaView, StyleSheet } from "react-native";
import React, { useState } from "react";
import { CustomHeader } from "@metlife-one/customheader";
import { Button } from "@metlife-one/button";

import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import styles from "./DetailScreenStyles";
import { MetlifeWebView } from "@metlife-one/metlifewebview";

const DetailScreen = ({ navigation, route, ...props }) => {
  const { item, selectedMedicalConcern, handleSelectCheckbox } = route?.params;
  const source = {
    html: item.description,
  };

  return (
    <View style={styles.mainContainer}>
      <CustomHeader
        showBackBtn={true}
        showCloseBtn={false}
        backHandler={() => navigation.goBack(null)}
        isProgressBar={false}
        subTitle={""}
      />

      <SafeAreaView style={styles.container}>
        <MetlifeWebView source={source} />

        <View style={{ paddingHorizontal: wp(4) }}>
          <Button
            onPress={() => {
              handleSelectCheckbox(
                item,
                item?.speciality ? "speciality" : "medicalConcern"
              );
              navigation.goBack(null);
            }}
            text={
              item?.slug === selectedMedicalConcern?.slug
                ? "Unselect"
                : "Select"
            }
            primary={!(item?.slug === selectedMedicalConcern?.slug)}
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

export default DetailScreen;
