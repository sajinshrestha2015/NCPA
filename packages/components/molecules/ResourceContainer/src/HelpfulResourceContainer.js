import React, { useEffect, useRef } from "react";
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { TextIconCardWithCTA } from "@metlife-one/cards";
import { CarouselCard } from "@metlife-one/carouselcard";
import styles from "./HelpfulResource.styles";
import { agent, calculator } from "../assets/index";

const DEFAULT_DATA = [
  {
    title: "title prop in DEFAULT_DATA array",
    description:
      "description prop, route for onPress routing, icon in DEFAULT_DATA array",
    footerText: "footerText prop in DEFAULT_DATA array",
    icon: agent,
    route: "BecomeAgent",
  },
  {
    title: "title prop in DEFAULT_DATA array",
    description:
      "description prop in DEFAULT_DATA array, route prop for onPress routing",
    footerText: "footerText prop in DEFAULT_DATA array",
    icon: calculator,
    route: "BecomeAgent",
  },
  {
    title: "title prop in DEFAULT_DATA array",
    description:
      "description prop in DEFAULT_DATA array, route prop for onPress routing",
    footerText: "footerText prop in DEFAULT_DATA array",
    icon: agent,
    route: "BecomeAgent",
  },
];

const HelpfulResourceContainer = ({
  navigation,
  clickHandler,
  resourceTitle = "resourceTitle prop",
  resourceCTA = "resourceCTA prop",
  data = DEFAULT_DATA,
  customContainerStyle,
}) => {
  const windowWidth = Dimensions.get("window").width;
  const previewCount = 1; //No. of cards you want to see at the start
  const itemWidth = windowWidth / (previewCount + 0.1); //qucik mafths
  const startScroll = (itemWidth * 1.95) / 2;
  const snapToOffsets = data?.map((x, i) => {
    return i * itemWidth * previewCount + startScroll;
  });

  const flatlistRef = useRef();
  useEffect(() => {
    if (flatlistRef.current)
      flatlistRef.current.scrollToOffset({
        offset: startScroll,
        animated: false,
      });
  }, [flatlistRef]);

  if (data.length === 1) {
    const item = data[0];
    return (
      <View style={{ customContainerStyle }}>
        <View style={styles.titleContainer}>
          <Text style={styles.carouselTitle}>{resourceTitle}</Text>
          {resourceCTA && (
            <TouchableOpacity onPress={clickHandler}>
              <Text style={styles.button}>{resourceCTA}</Text>
            </TouchableOpacity>
          )}
        </View>
        <View
          style={{
            paddingLeft: 16,
            paddingRight: 16,
          }}
        >
          <TextIconCardWithCTA
            icon={item.icon}
            cardTitle={item.title}
            description={item.description}
            footerText={item.footerText}
            onCustomEntryCardPress={() => navigation.navigate(item.route)}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={{ customContainerStyle }}>
      <View style={styles.titleContainer}>
        <Text style={styles.carouselTitle}>{resourceTitle}</Text>
        {resourceCTA && (
          <TouchableOpacity onPress={clickHandler}>
            <Text style={styles.button}>{resourceCTA}</Text>
          </TouchableOpacity>
        )}
      </View>
      <FlatList
        contentContainerStyle={
          {
            // backgroundColor: "red", //For spacing and troubleshooting
          }
        }
        data={data}
        pagingEnabled={true}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        snapToOffsets={snapToOffsets}
        snapToAlignment={"center"}
        decelerationRate={0}
        ref={flatlistRef}
        renderItem={({ item, index }) => {
          return (
            <View
              style={{
                width: itemWidth,
                paddingLeft: 16,
                paddingRight: index === data.length - 1 ? 16 : 0,
              }}
              key={index}
            >
              <TextIconCardWithCTA
                icon={item.icon}
                cardTitle={item.title}
                description={item.description}
                footerText={item.footerText}
                onCustomEntryCardPress={() => navigation.navigate(item.route)}
              />
            </View>
          );
        }}
      />
    </View>
  );
};
export { HelpfulResourceContainer };
