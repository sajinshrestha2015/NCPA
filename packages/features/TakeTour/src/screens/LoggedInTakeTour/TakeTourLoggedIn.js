import React, { useState, useCallback, useRef, useEffect } from "react";
import {
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { HeaderInnerPageGradient } from "@metlife-one/header";
import { data } from "../../data/TakeTourLoggedInData";
import { dataN2New, dataN2Old } from "../../data/TakeTourLoggedInDataN2";
import { styles } from "./TakeTourLoggedIn.Styles";
import { useAsyncStorage } from "@react-native-async-storage/async-storage";
import { useAuth } from "@metlife-apac/react-hooks";
import { MetLifeButton } from "@metlife-one/button/src";
const { width } = Dimensions.get("screen");

const TakeTourLoggedIn = ({ navigation }) => {
  const N2_OLD = "N2_OLD"; //old customer N2
  const N2_NEW = "N2_NEW"; // new customer N2
  const N3_ABOVE = "N3_AND_ABOVE"; // N3, N4, N5

  const [takeTourData, setTakeTourData] = useState(data);
  const { setItem } = useAsyncStorage("@intro_slider");
  const { setItem: setPersonalizedExp } = useAsyncStorage(
    "@personalized_experience"
  );
  const { profile } = useAuth();
  const personalizedExperience = profile?.personalizedExperience;
  const ref = useRef(null);
  const [index, setIndex] = useState(0);

  // transforming data for user-types
  useEffect(() => {
    const tierUpgradeSplash = personalizedExperience?.tierUpgradeSplash;
    // appUpgrade value getting as a string
    const isAppUpgraded =
      personalizedExperience?.appUpgrade == "true" ? true : false;
    if (isAppUpgraded) {
      setTakeTourData(data);
    } else if (tierUpgradeSplash === N2_NEW) {
      setTakeTourData(dataN2New);
    } else if (tierUpgradeSplash === N2_OLD || tierUpgradeSplash === N3_ABOVE) {
      setTakeTourData(dataN2Old);
    }
  }, [profile]);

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
      <HeaderInnerPageGradient
        title=""
        showCloseButton={false}
        showBackButton={false}
      />
      <FlatList
        ref={ref}
        initialScrollIndex={index}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        keyExtractor={(item) => item.id}
        data={takeTourData}
        renderItem={renderItem}
        onMomentumScrollEnd={onScrollEnd}
      />
      <View style={styles.footerContainer}>
        {personalizedExperience?.tierUpgradeSplash != N2_NEW ? (
          // indicator & buttons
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
              {takeTourData?.map((d, idx) => (
                <View
                  key={idx}
                  style={[styles.dot, idx === index && styles.dotActive]}
                />
              ))}
            </View>
            <TouchableOpacity
              style={{ position: "absolute", right: 0 }}
              onPress={async () => {
                if (index === takeTourData?.length - 1) {
                  await setItem("true");
                  await setPersonalizedExp(
                    JSON.stringify(profile?.personalizedExperience)
                  );
                  navigation.navigate("BottomNavigator");
                } else setIndex((prevIndex) => prevIndex + 1);
              }}
            >
              <Text style={styles.indicatorText}>
                {index === takeTourData?.length - 1 ? "Begin" : "Next"}
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          // start exploring button
          <View>
            <MetLifeButton
              style={{ width: "100%" }}
              variant="primary-reverse"
              text="Start Exploring"
              onPress={async () => {
                await setItem("true");
                await setPersonalizedExp(
                  JSON.stringify(profile?.personalizedExperience)
                );
                navigation.navigate("BottomNavigator");
              }}
            />
          </View>
        )}
      </View>
    </>
  );
};

export { TakeTourLoggedIn };
