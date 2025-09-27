import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  FlatList,
  Dimensions,
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import { fontFamily, fontSizes } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors";
import { CardWithLogoIllustration } from "@metlife-one/cards";

import { health360Data, PremiumHolderCards } from "../data/360Health";

const Health360Widget = ({
  style,
  clickHandler,
  navigation,
  profilePackage,
  hraClick,
}) => {
  const TypeOfUsersCardContent = (profilePackage) => {
    switch (profilePackage) {
      case "N0":
        return health360Data;
      case "N1":
        return health360Data;
      case "N2":
        return health360Data;
      case "N2Old":
        return PremiumHolderCards;
      case "N3":
        return PremiumHolderCards;
      case "N4":
        return PremiumHolderCards;
      case "N5":
        return PremiumHolderCards;
      default:
        return health360Data;
    }
  };

  const windowWidth = Dimensions.get("window").width;

  const flatlistRef = useRef();

  const previewCount = 1;
  //to center items
  //the screen will show `previewCount` + 1/4 firstItemWidth + 1/4 lastItemWidth
  //so for example if previewCount = 3
  //itemWidth will be =>>> itemWidth = screenWidth / (3 + 1/4 + 1/4)
  const itemWidth = windowWidth / (previewCount + 0.1);

  const startScroll = (itemWidth * 1.95) / 500;

  const snapToOffsets = TypeOfUsersCardContent(profilePackage)?.product.map(
    (x, i) => {
      return i * itemWidth * previewCount + startScroll;
    }
  );

  useEffect(() => {
    if (flatlistRef.current)
      flatlistRef.current.scrollToOffset({
        offset: startScroll,
        animated: false,
      });
  }, [flatlistRef]);

  return (
    <>
      <View style={style}>
        <View style={styles.titleContainer}>
          <Text style={styles.carouselTitle}>360Health</Text>
          <TouchableOpacity onPress={clickHandler}>
            <Text style={styles.button}>See all</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          ref={flatlistRef}
          style={{}}
          pagingEnabled={true}
          horizontal={true}
          decelerationRate={0}
          snapToOffsets={snapToOffsets}
          snapToAlignment={"center"}
          maxToRenderPerBatch={2}
          data={TypeOfUsersCardContent(profilePackage).product}
          renderItem={({ item, index }) => {
            return (
              <View
                key={item.id}
                style={{
                  width: itemWidth,
                  paddingLeft: 16,
                  paddingRight:
                    index ===
                    TypeOfUsersCardContent(profilePackage)?.product.length - 1
                      ? 16
                      : 0,
                }}
              >
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => {
                    item.id == 1 ? hraClick() : navigation.navigate(item.route);
                  }}
                >
                  <CardWithLogoIllustration
                    titleLine1={item.title1}
                    titleLine2={item.title2}
                    description={item.description}
                    cardImage={item.cardImage}
                    linkText={item.linkText}
                    onTextPress={() => {
                      item.id == 1
                        ? hraClick()
                        : navigation.navigate(item.route);
                    }}
                  ></CardWithLogoIllustration>
                </TouchableOpacity>
              </View>
            );
          }}
          showsHorizontalScrollIndicator={false}
        />
      </View>
    </>
  );
};

export { Health360Widget };

const styles = StyleSheet.create({
  carouselTitle: {
    color: COLORS.darkestgray,
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: fontSizes.h3,
    lineHeight: 24,
    letterSpacing: 0,
    marginBottom: 10,
  },
  titleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    paddingLeft: 16,
  },
  button: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: fontSizes.secondary,
    color: COLORS.blue2,
    lineHeight: 19,
    letterSpacing: 0,
    paddingRight: 16,
  },
});
