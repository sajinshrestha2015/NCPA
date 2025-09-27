import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  Text, View, FlatList, TouchableOpacity, Image, Dimensions, StatusBar
} from 'react-native';
import { data } from "../../data/TakeTourPreLoggedInData";
import { styles } from "./TakeTourPreLoggedIn.Style";
import { useAsyncStorage } from "@react-native-async-storage/async-storage";
import { logo } from '../../../assets'
import { HeaderLogo } from "@metlife-one/header";

const { width } = Dimensions.get("screen");

const TakeTourPreLoggedIn = ({ navigation }) => {
  const { setItem } = useAsyncStorage('@taketour_slider')

  const ref = useRef(null);
  const [index, setIndex] = useState(0);


  const onScrollEnd = useCallback(
    (event) => {
      const offset = event.nativeEvent.contentOffset.x;
      const currentIndex = Math.round(offset / width);
      setIndex(currentIndex);
    },
    [index]
  );

  useEffect(() => {
    ref.current?.scrollToIndex({
      index,
      animated: true,
    });
  }, [index]);

  const renderItem = useCallback(
    ({ item }) => (
      <View style={styles.container}>
        <Image style={styles.image} source={item.image} />
        <View style={styles.textSection}>
          <View style={styles.textContainer}>
            <Text style={styles.textTitle}>{item.title}</Text>
            <Text style={styles.textSubtitle}>{item.subtitle}</Text>
          </View>
        </View>
      </View>
    ),
    []
  );

  return (
    <>
      <HeaderLogo
        title={logo}
      />
      <FlatList
        ref={ref}
        initialScrollIndex={index}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        keyExtractor={(item) => item.id}
        data={data}
        renderItem={renderItem}
        onMomentumScrollEnd={onScrollEnd}
      />
      <View style={styles.footerContainer}>
        <View style={styles.indicatorContainer}>
          <TouchableOpacity
            style={{ position: "absolute", left: 0 }}
            onPress={() => setIndex((prevIndex) => prevIndex - 1)}
          >
            <Text style={styles.indicatorText}>
              {index === 0 ? null : "Back"}
            </Text>
          </TouchableOpacity>
          <View style={{ flexDirection: "row" }}>
            {data.map((d, idx) => (
              <View
                key={idx}
                style={[styles.dot, idx === index && styles.dotActive]}
              />
            ))}
          </View>
          <TouchableOpacity
            style={{ position: "absolute", right: 0 }}
            onPress={async () => {
              if (index === data.length - 1) {
                await setItem('true')
                navigation.navigate('BottomNavigator', { navigateFrom: 'PreLoginSplash' })
              } else
                setIndex((prevIndex) => prevIndex + 1)
            }}
          >
            <Text style={styles.indicatorText}>
              Next
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

export { TakeTourPreLoggedIn };