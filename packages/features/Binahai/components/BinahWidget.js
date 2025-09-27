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
import { CardWithImageBlack } from "@metlife-one/cards";

import { HRAData } from "../data/HRA";

const BinahWidget = ({ style, clickHandler, navigation }) => {
  const windowWidth = Dimensions.get("window").width;

  const flatlistRef = useRef();

  const previewCount = 1;
  //to center items
  //the screen will show `previewCount` + 1/4 firstItemWidth + 1/4 lastItemWidth
  //so for example if previewCount = 3
  //itemWidth will be =>>> itemWidth = screenWidth / (3 + 1/4 + 1/4)
  const itemWidth = windowWidth / (previewCount + 0.1);

  const startScroll = (itemWidth * 1.95) / 2;

  const snapToOffsets = HRAData.product?.map(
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
        <FlatList
          ref={flatlistRef}
          style={{}}
          pagingEnabled={true}
          horizontal={true}
          decelerationRate={0}
          snapToOffsets={snapToOffsets}
          snapToAlignment={"start"}
          maxToRenderPerBatch={2}
          data={HRAData.product}
          renderItem={({ item, index }) => {
            return (
              <View
                key={item.id}
                style={{
                  width: itemWidth,
                  paddingLeft: 16,
                  paddingRight: index === HRAData.product.length - 1 ? 16 : 0,
                }}
              >
                <CardWithImageBlack
                  titleLine1={item.title1}
                  titleLine2={item.title2}
                  description={item.description}
                  cardImage={item.cardImage}
                  linkText={item.linkText}
                  onTextPress={() => {
                    navigation.navigate(item.route);
                  }}
                ></CardWithImageBlack>
              </View>
            );
          }}
          showsHorizontalScrollIndicator={false}
        />
      </View>
    </>
  );
};

export { BinahWidget };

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
