import React, { useState, useEffect, useRef, useCallback } from "react";
import { FlatList, Dimensions, View } from "react-native";
import { CarouselCard } from "@metlife-one/carouselcard";

import { ImageTextIconCard } from "@metlife-one/cards";
//Mock Data
import { InsurancePlansData } from "../EligibiltyCheck/InsurancePlansData";

//webview modal
import { ModalWithWebview } from "@metlife-one/modalwithwebview";
import { useModal } from "@metlife-apac/react-hooks";

const InsuranceWidget = ({ clickHandler }) => {
  const [data, setData] = useState(InsurancePlansData);

  const windowWidth = Dimensions.get("window").width;

  const flatlistRef = useRef();

  const previewCount = 1;

  const itemWidth = windowWidth / (previewCount + 0.1);

  const startScroll = (itemWidth * 1) / 1;

  //managing webview popup
  const { toggle, isShowing } = useModal();
  const [url, setUrl] = useState("");

  const snapToOffsets = data.map((x, i) => {
    return i * itemWidth * previewCount + startScroll;
  });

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

  //This could be its own hook/service in the future
  const getData = async () => {
    const url = ""; //PASS YOUR URL HERE in the future!

    if (url === "") {
      return setData(InsurancePlansData);
    } else {
      await axios(url)
        .then((response) => {
          setData(response);
        })
        .catch((error) => console.error(error.data));
    }
  };
  return (
    <>
      <FlatList
        ref={flatlistRef}
        style={{}}
        pagingEnabled={true}
        horizontal={true}
        decelerationRate={0}
        snapToOffsets={snapToOffsets}
        snapToAlignment={"center"}
        maxToRenderPerBatch={2}
        data={data}
        renderItem={({ item, index }) => {
          return (
            <View
              key={item.id}
              style={{
                width: itemWidth,
                paddingLeft: 16,
                paddingRight: index === data.length - 1 ? 16 : 0,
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
                  // __DEV__ && console.log("CTA Pressed");
                }}
                onPress={() => {
                  toggle();
                  setUrl(item.link);
                  // __DEV__ && console.log("PressCard Pressed");
                }}
              ></ImageTextIconCard>
            </View>
          );
        }}
        showsHorizontalScrollIndicator={false}
      />
      {/* <ScrollView
                horizontal={true}
                decelerationRate={"normal"}
                bounces={true}
                showsHorizontalScrollIndicator={false}
                centerContent>
                {data.map((item) => (
                    <ImageTextIconCard
                        ContainerStyle={{}}
                        key={item.id}
                        icon={item.icon}
                        cardTitle={item.name}
                        description={item.description}
                        footerText="Product Details"
                        image={item.cardimage}
                        // ContainerStyle={{ marginHorizontal: 15 }} //for spacing
                        onPress={() => {
                            toggle();
                            setUrl(item.link);
                        }}
                    />
                ))}
            </ScrollView> */}
      <ModalWithWebview
        clickHandler={toggle}
        showModal={isShowing}
        hyperlink={url}
      ></ModalWithWebview>
    </>
  );
};

export { InsuranceWidget };
