import { View } from "react-native";
import React, { useEffect } from "react";
import { CustomHeader } from "@metlife-one/customheader";
import { Button } from "@metlife-one/button";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import styles from "./DetailScreenStyles";
import { MetlifeWebView } from "@metlife-one/metlifewebview";
import { useAuth } from "@metlife-apac/react-hooks";
import { xdmEdgeSendEvent } from "@metlife-one/helper";

const DetailScreen = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { profile } = useAuth();

  const { item, selectedMedicalConcern, handleSelectCheckbox } = route?.params;
  const source = {
    html: item.description,
  };
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: item?.slug + "/tele doc/np one",
      previousPage: "select your medical concern/tele doc/np one",
      profile: profile,
      formName: "Tele Doctor Form",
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
        title={"General Doctor Tele-Consultation"}
        subTitle={""}
      />

      <View
        style={[styles.container, { paddingBottom: insets?.bottom || wp(4) }]}
      >
        <MetlifeWebView source={source} />

        <View style={{ paddingHorizontal: wp(4) }}>
          <Button
            onPress={() => {
              handleSelectCheckbox(item);
              const data = {
                eventType: "interactions", //views
                currentPage: item?.slug + "/tele doc/np one",
                previousPage: "select your medical concern/tele doc/np one",
                profile: profile,
                formName: "Tele Doctor Form",
                cta:
                  item?.slug === selectedMedicalConcern?.slug
                    ? "Unselect"
                    : "Select",
                type: "other", //<other/download/exit>
              };
              xdmEdgeSendEvent(data);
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
      </View>
    </View>
  );
};

export default DetailScreen;
