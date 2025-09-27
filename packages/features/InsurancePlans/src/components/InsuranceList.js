import React, { useState, useEffect, useContext } from "react";
import {
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
  FlatList,
  SectionList,
} from "react-native";
import { COLORS } from "@metlife-one/colors";
import { fontFamily, fontSizes } from "@metlife-one/assets";
import { ImageTextIconCard } from "@metlife-one/cards";
import { insuranceData } from "../data/insurance-data";
import { ModalWithWebview } from "@metlife-one/modalwithwebview";
import { useModal } from "@metlife-apac/react-hooks";

const InsuranceList = () => {
  const { toggle, isShowing } = useModal();
  const [url, setUrl] = useState("");

  const FormattingSectionData = () => {
    let arr = [];

    let healthObject = { category: "health", data: [] };
    let educationObject = { category: "education", data: [] };
    let savingsObject = { category: "savings and investment", data: [] };
    let retirementObject = { category: "retirement", data: [] };

    for (const item of insuranceData.product) {
      if (item.category === "health") {
        healthObject.data.push(item);
      }
      if (item.category === "education") {
        educationObject.data.push(item);
      }
      if (item.category === "savings") {
        savingsObject.data.push(item);
      }
      if (item.category === "retirement") {
        retirementObject.data.push(item);
      }
    }

    arr.push(healthObject, educationObject, savingsObject, retirementObject);

    return arr;
  };

  let data = FormattingSectionData();

  let selectedCard = insuranceData?.product.filter((item) => {
    let filteredObject = item.link === url;
    return filteredObject;
  });

  return (
    <>
      <View style={styles.sectionWrapper}>
        {data?.map(({ category, data }) => (
          <View key={category}>
            <View style={styles.catWrapper}>
              <Text style={styles.catTitle}>{category}</Text>
            </View>
            {data?.map(({ name, icon, cardimage, link, description }) => (
              <View style={styles.cardWrapper} key={name}>
                <ImageTextIconCard
                  cardTitle={name}
                  description={description}
                  icon={icon}
                  image={cardimage}
                  footerText={"Product Details"}
                  onPress={() => {
                    toggle();
                    setUrl(link);
                  }}
                  ctaPress={() => {
                    toggle();
                    setUrl(link);
                  }}
                />
              </View>
            ))}
          </View>
        ))}
      </View>
      <ModalWithWebview
        isVisible={isShowing}
        onPressClose={toggle}
        onPressBackdrop={toggle}
        title={selectedCard[0]?.name}
        hyperlink={url}
      />
    </>
  );
};

export { InsuranceList };

const styles = StyleSheet.create({
  sectionWrapper: {
    paddingHorizontal: 16,
  },
  catWrapper: { marginVertical: 10 },
  catTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    color: COLORS.darkestgray,
    fontSize: fontSizes.h3,
    textTransform: "capitalize",
  },
  cardWrapper: {
    marginVertical: 7.5,
  },
});
