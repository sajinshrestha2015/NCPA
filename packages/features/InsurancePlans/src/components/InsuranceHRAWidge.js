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
import { ImageTextIconCard } from "@metlife-one/cards";

import { insuranceHRAData } from "../data/insuranceHRA-data";

//webview modal
import { ModalWithWebview } from "@metlife-one/modalwithwebview";
import { useModal } from "@metlife-apac/react-hooks";

const InsuranceHRAWidget = ({ style, clickHandler, showTitle = true }) => {
  const [data, setData] = useState(insuranceHRAData);

  const windowWidth = Dimensions.get("window").width;

  const flatlistRef = useRef();

  const previewCount = 1;
  //to center items
  //the screen will show `previewCount` + 1/4 firstItemWidth + 1/4 lastItemWidth
  //so for example if previewCount = 3
  //itemWidth will be =>>> itemWidth = screenWidth / (3 + 1/4 + 1/4)
  const itemWidth = windowWidth / (previewCount + 0.1);

  const startScroll = (itemWidth * 1.95) / 2;

  //managing webview popup
  const { toggle, isShowing } = useModal();
  const [url, setUrl] = useState("");

  const snapToOffsets = data.product.map((x, i) => {
    return i * itemWidth * previewCount + startScroll;
  });
  //This could be its own hook/service in the future
  const getData = useCallback(async () => {
    const url = ""; //PASS YOUR URL HERE in the future!

    if (url === "") {
      return setData(insuranceHRAData);
    } else {
      await axios(url)
        .then((response) => {
          setData(response);
        })
        .catch((error) => console.error(error.data));
    }
  }, [data]);

  useEffect(() => {
    getData();
  }, []);

  useEffect(() => {
    if (flatlistRef.current)
      flatlistRef.current.scrollToOffset({
        offset: startScroll,
        animated: false,
      });
  }, [flatlistRef]);

  let selectedCard = data?.product.filter((item) => {
    let filteredObject = item.link === url;

    return filteredObject;
  });

  return (
    <>
      <View style={style}>
        {showTitle && (
          <View style={styles.titleContainer}>
            <Text style={styles.carouselTitle}>Our Insurance plans</Text>
            <TouchableOpacity onPress={clickHandler}>
              <Text style={styles.button}>See all</Text>
            </TouchableOpacity>
          </View>
        )}

        <FlatList
          ref={flatlistRef}
          style={{}}
          pagingEnabled={true}
          horizontal={true}
          decelerationRate={0}
          snapToOffsets={snapToOffsets}
          snapToAlignment={"center"}
          maxToRenderPerBatch={2}
          data={data.product}
          renderItem={({ item, index }) => {
            return (
              <View
                key={item.id}
                style={{
                  width: itemWidth,
                  paddingLeft: 16,
                  paddingRight: index === data.product.length - 1 ? 16 : 0,
                  shadowColor: "#0000001A",
                  shadowOpacity: 2,
                  shadowRadius: 5,
                  elevation: 3,
                  marginBottom: 5,
                }}
              >
                <ImageTextIconCard
                  ContainerStyle={{}}
                  icon={item.icon}
                  cardTitle={item.name}
                  description={item.description}
                  image={item.cardimage}
                  footerText={"View More"}
                  ctaPress={() => {
                    toggle();
                    setUrl(item.link);
                    __DEV__ && console.log("CTA Pressed");
                  }}
                  onPress={() => {
                    toggle();
                    setUrl(item.link);
                    __DEV__ && console.log("PressCard Pressed");
                  }}
                ></ImageTextIconCard>
              </View>
            );
          }}
          showsHorizontalScrollIndicator={false}
        />
      </View>
      <ModalWithWebview
        isVisible={isShowing}
        onPressClose={toggle}
        onPressBackdrop={toggle}
        hyperlink={url}
        title={selectedCard[0]?.name}
      />
    </>
  );
};

export { InsuranceHRAWidget };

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
