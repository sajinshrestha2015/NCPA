import React, { useEffect } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import { CustomHeader } from "@metlife-one/customheader";
import { Button } from "@metlife-one/button";
import { MetlifeWebView } from "@metlife-one/metlifewebview";

import styles from "./DetailScreenStyles";
import { useAuth } from "@metlife-apac/react-hooks";
import { xdmEdgeSendEvent } from "@metlife-one/helper";

const DetailScreen = ({ navigation, route }) => {
  const { profile } = useAuth();
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage:
        item?.slug +
        "/select medical concern or specialty/visit a doctor/np one",
      previousPage: "select medical concern or specialty/visit a doctor/np one",
      profile: profile,
      // formName: "Vist a doctor form",
    };
    xdmEdgeSendEvent(data);
  }, []);
  const insets = useSafeAreaInsets();

  const { item, selectedMedicalConcern, handleSelectCheckbox, type } =
    route?.params;
  const source = {
    html: item?.description,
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
        subTitle={false}
      />

      <MetlifeWebView source={source} />

      <View style={styles.bottom}>
        <Button
          onPress={() => {
            const data = {
              eventType: "interactions", //views
              currentPage:
                item?.slug +
                "/select medical concern or specialty/visit a doctor/np one",
              previousPage:
                "select medical concern or specialty/visit a doctor/np one",
              profile: profile,
              // formName: "Vist a doctor form",
              cta: `${selectedMedicalConcern?.slug ? "Unselect" : "Select"}`,
              type: "other",
            };
            xdmEdgeSendEvent(data);
            handleSelectCheckbox?.(item, type);
            navigation.goBack(null);
          }}
          text={
            item?.slug === selectedMedicalConcern?.slug ? "Unselect" : "Select"
          }
          primary={!(item?.slug === selectedMedicalConcern?.slug)}
        />
      </View>
    </View>
  );
};

export default DetailScreen;
