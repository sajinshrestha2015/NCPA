import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { HeaderWithGradient } from "@metlife-one/headerwithgradient";
import { COLORS } from "@metlife-one/colors";
import { fontFamily, fontSizes } from "@metlife-one/assets";
import {
  coverage,
  competitive,
  document,
  chervondown,
  chervonup,
} from "../../assets";
import { MetLifeButton } from "@metlife-one/button";
import { TextInfoCard2 } from "@metlife-one/cards";

const ProductDetail = ({ navigation, route }) => {
  const { item } = route.params;

  const clickHandler = () => {
    navigation.navigate(item.route, { item: item });
  };
  return (
    <ScrollView style={styles.container}>
      <Image source={item.detailimage} style={styles.image} />
      <HeaderWithGradient
        customContainerStyle={{ height: 90 }}
        title={item.name}
        onBackButtonPress={() => navigation.goBack()}
      />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.name}</Text>
        <IconSector />
        <ReadMore>{item.detaildescription}</ReadMore>
      </View>
      <FinancialProtectionSection
        data={item.summarycard}
      ></FinancialProtectionSection>
      <Text style={{ paddingHorizontal: 16 }}>
        {item.name} has the following packages for you to select from:
      </Text>
      <View style={{ paddingHorizontal: 16 }}>
        {item.options?.map((card) => (
          <TextInfoCard2
            key={card.title}
            title={card.title}
            description={card.description}
            range={"Rs.50,000 - Rs.50,000,000"}
          ></TextInfoCard2>
        ))}
        {!item.options && <MockCard></MockCard>}
      </View>
      <View
        style={{
          paddingHorizontal: 16,
          paddingVertical: 25,
          width: "100%",
          backgroundColor: COLORS.white,
        }}
      >
        <MetLifeButton text={"Select this plan"} onPress={clickHandler} />
      </View>
    </ScrollView>
  );
};

export { ProductDetail };

const IconSector = () => {
  return (
    <View style={styles.iconSector}>
      <View style={styles.iconBox}>
        <Image source={document} style={styles.iconSize}></Image>
        <Text>Flexible Policy Terms</Text>
      </View>
      <View style={styles.iconBox}>
        <Image source={competitive} style={styles.iconSize}></Image>
        <Text>Competitive Premium</Text>
      </View>
      <View style={styles.iconBox}>
        <Image source={coverage} style={styles.iconSize}></Image>
        <Text>High Financial Coverage</Text>
      </View>
    </View>
  );
};

const ReadMore = ({ children }) => {
  const [active, setActive] = useState(false);
  return (
    <>
      <Text
        style={styles.description}
        numberOfLines={active === true ? null : 4}
      >
        {children}
      </Text>
      <View
        style={{ alignItems: "center", width: "100%", paddingVertical: 15 }}
      >
        <TouchableOpacity onPress={() => setActive(!active)}>
          <View style={{ flexDirection: "row", color: COLORS.blue2 }}>
            <Text
              style={{
                color: COLORS.blue2,
                fontFamily: fontFamily.NotoSans.Bold,
                letterSpacing: 0,
                lineHeight: 19,
                fontSize: fontSizes.secondary,
              }}
            >
              Read More
            </Text>
            <Image
              source={active ? chervonup : chervondown}
              style={{ width: 20, height: 20, color: COLORS.blue2 }}
            ></Image>
          </View>
        </TouchableOpacity>
      </View>
    </>
  );
};

const FinancialProtectionSection = ({ data }) => {
  return (
    <View
      style={{
        paddingHorizontal: 16,
        backgroundColor: COLORS.white,
        paddingVertical: 26,
        alignItems: "center",
        width: "100%",
      }}
    >
      <Text
        style={{
          fontFamily: fontFamily.MetLifeCircular.Bold,
          color: COLORS.darkestgray,
          fontSize: fontSizes.h3,
          letterSpacing: 0,
          lineHeight: 24,
        }}
      >
        Financial protection for you
      </Text>
      {data.map((item) => {
        return (
          <View
            key={item.id}
            style={{
              flexDirection: "column",
              alignItems: "center",
              borderBottomWidth: 1,
              paddingVertical: 25,
              width: "100%",
              borderColor: COLORS.gray,
            }}
          >
            <Image
              source={item.icon}
              style={{ width: 40, height: 40, marginBottom: 15 }}
            ></Image>
            <Text
              style={{
                textAlign: "center",
                fontFamily: fontFamily.NotoSans.Regular,
                color: COLORS.darkestgray,
                letterSpacing: -0.16,
                lineHeight: 23,
              }}
            >
              {item.description}
            </Text>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
    display: "flex",
  },
  image: {
    resizeMode: "cover",
    width: Dimensions.get("screen").width,
  },
  textContainer: {
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 16,
  },
  title: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 28,
    color: COLORS.darkestgray,
    paddingBottom: 10,
  },
  description: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    color: COLORS.darkestgray,
    textAlign: "left",
  },
  contactContainer: {
    marginHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 30,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray,
  },
  contactUs: {
    fontFamily: fontFamily.NotoSans.SemiBold,
    fontSize: 16,
    lineHeight: 23,
    color: COLORS.darkestgray,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 15,
  },
  contactItemTitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.darkgray,
    width: 90,
  },
  contactItemLink: {
    fontFamily: fontFamily.NotoSans.SemiBold,
    fontSize: 16,
    lineHeight: 23,
    color: COLORS.blue2,
  },
  iconSector: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
  },
  iconSize: {
    height: 40,
    width: 40,
  },
  iconBox: {
    width: 107,
    flexDirection: "column",
    alignItems: "center",
  },
});
