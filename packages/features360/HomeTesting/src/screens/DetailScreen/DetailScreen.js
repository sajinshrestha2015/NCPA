import React, { useEffect } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import { CustomHeader } from "@metlife-one/customheader";
import { Button } from "@metlife-one/button";
import { MetlifeWebView } from "@metlife-one/metlifewebview";

import styles from "./DetailScreenStyles";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
import { useAuth } from "@metlife-apac/react-hooks";

const DetailScreen = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();

  const { item, handleSelectCheckbox } = route?.params;
  const source = {
    html: item.description,
  };
  const { profile } = useAuth();
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: item?.slug + "/home medical test/np one",
      previousPage: "select medical test/home medical test/np one",
      profile: profile,
      // formName: "Home Testing Form",
    };
    xdmEdgeSendEvent(data);
  }, []);
  return (
    <View style={styles.mainContainer}>
      <CustomHeader
        showBackBtn={true}
        showCloseBtn={false}
        backHandler={() => navigation.goBack(null)}
        isProgressBar={false}
        subTitle={""}
      />

      <View
        style={[styles.container, { paddingBottom: insets?.bottom || wp(4) }]}
      >
        <MetlifeWebView source={source} />

        <View style={{ paddingHorizontal: wp(4) }}>
          <Button
            onPress={() => {
              const data = {
                eventType: "interactions", //views
                currentPage: item?.slug + "/home medical test/np one",
                previousPage: "select medical test/home medical test/np one",
                profile: profile,
                // formName: "Home Testing Form",
                cta: `${item?.selected ? "Unselect" : "Select"}`,
                type: "other",
              };
              xdmEdgeSendEvent(data);
              handleSelectCheckbox(item);
              navigation.goBack(null);
            }}
            text={item?.selected ? "Unselect" : "Select"}
            primary={!item?.selected || false}
          />
        </View>
      </View>
    </View>
  );
};

export default DetailScreen;
