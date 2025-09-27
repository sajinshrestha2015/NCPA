import React from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import { CustomHeader } from "@metlife-one/customheader";
import { Button } from "@metlife-one/button";
import { MetlifeWebView } from "@metlife-one/metlifewebview";

import styles from "./DetailScreenStyles";

const DetailScreen = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { item, selectedSpeciality, handleSelectCheckbox } = route?.params;

  const source = {
    html: item.description,
  };

  return (
    <View
      style={[styles.container, { paddingBottom: insets?.bottom || wp(4) }]}
    >
      <CustomHeader
        showBackBtn={true}
        showCloseBtn={false}
        backHandler={() => navigation.goBack(null)}
        isProgressBar={false}
        subTitle={""}
      />

      <MetlifeWebView source={source} />

      <View style={styles.bottom}>
        <Button
          onPress={() => {
            handleSelectCheckbox(item);
            navigation.goBack(null);
          }}
          text={item?.slug === selectedSpeciality?.slug ? "Unselect" : "Select"}
          primary={!(item?.slug === selectedSpeciality?.slug)}
        />
      </View>
    </View>
  );
};

export default DetailScreen;
