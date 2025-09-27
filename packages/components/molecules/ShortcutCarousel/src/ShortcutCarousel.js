import React, { useState, useCallback } from "react";
import { Dimensions, FlatList, ScrollView, View } from "react-native";
import { Shortcut } from "@metlife-one/shortcut";
import { styles } from "./ShortcutCarousel.styles";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
import { useAuth } from "@metlife-apac/react-hooks";

export const ShortcutCarousel = ({ style, navigation, data = [] }) => {
  const { width } = Dimensions.get("screen");
  const [index, setIndex] = useState(0);
  const { profile } = useAuth();

  const onScrollEnd = useCallback(
    (event) => {
      const offset = event.nativeEvent.contentOffset.x;
      const currentIndex = Math.round(offset / width);
      setIndex(currentIndex);
    },
    [index]
  );

  return (
    <View style={style}>
      <ScrollView
        style={[
          styles.container,
          data.length > 8 && styles.containerWithScroll,
        ]}
        horizontal
        pagingEnabled
        bounces={false}
        alwaysBounceVertical={false}
        alwaysBounceHorizontal={false}
        showsHorizontalScrollIndicator={false}
        onScroll={onScrollEnd}
        scrollEventThrottle={20}
      >
        <FlatList
          style={{ width }}
          keyExtractor={(item) => item.title}
          data={data.filter((d, idx) => idx < 8)}
          numColumns={4}
          ItemSeparatorComponent={() => <View style={{ height: 20 }} />}
          renderItem={({ item }) => (
            <Shortcut
              style={{ width: "25%" }}
              title={item.title}
              source={item.source}
              onPress={
                item.navigate
                  ? () => {
                      if (item.navigate == "ContactAnAgent") {
                        xdmEdgeSendEvent({
                          eventType: "interactions", //views
                          cta: "Contact Agent",
                          type: "other",
                          currentPage: "home/my insurance/np one",
                          previousPage: "home/np one",
                          profile: profile,
                        });
                      }
                      navigation.navigate(item.navigate, item.params);
                    }
                  : () => {}
              }
            />
          )}
        />
        {data.length > 8 && (
          <FlatList
            style={{ width }}
            keyExtractor={(item) => item.title}
            data={data.filter((d, idx) => idx > 7)}
            numColumns={4}
            ItemSeparatorComponent={() => <View style={{ height: 20 }} />}
            renderItem={({ item }) => (
              <Shortcut
                style={{ width: "25%" }}
                title={item.title}
                source={item.source}
                onPress={
                  item.navigate
                    ? () => navigation.navigate(item.navigate, item.params)
                    : () => {}
                }
              />
            )}
          />
        )}
      </ScrollView>
      {data.length > 8 && (
        <View style={styles.dotContainer}>
          {new Array(Math.ceil(data.length / 8)).fill().map((d, idx) => (
            <View
              key={idx}
              style={[styles.dot, idx === index && styles.dotActive]}
            />
          ))}
        </View>
      )}
    </View>
  );
};
