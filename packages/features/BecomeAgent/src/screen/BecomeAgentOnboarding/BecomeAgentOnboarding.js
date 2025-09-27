import React, { useState, useRef, useCallback, useEffect } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTimeout } from "@metlife-apac/react-hooks";
import { HeaderInnerPageGradient } from "@metlife-one/header";
import { MetLifeButton } from "@metlife-one/button";
import { CustomModal } from "@metlife-one/custommodal";
import { data } from "./data";
import { styles } from "./BecomeAgentOnboarding.styles";
import FAQ from "../FAQ/Faq";

const { width } = Dimensions.get("screen");

export const BecomeAgentOnboarding = ({ navigation }) => {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const [abort, setAbort] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useTimeout(
    () => {
      ref.current?.scrollToIndex({
        index: 1,
        animated: true,
      });
      setIndex(1);
    },
    abort ? null : 3000
  );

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
        title="Become an Agent"
        showCloseButton={false}
        onPressBack={() => {
          setIndex((prevIndex) => {
            let startIndex = 0;
            if (prevIndex > 0) startIndex = prevIndex - 1;
            else navigation.navigate("Home");
            return startIndex;
          });
        }}
      />
      <View style={{ flex: 1 }} onTouchStart={() => setAbort(true)}>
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
              onPress={() => setIndex((prevIndex) => prevIndex + 1)}
            >
              <Text style={styles.indicatorText}>
                {index === data.length - 1 ? null : "Next"}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.buttonContainer}>
            <MetLifeButton
              style={{ width: "48%" }}
              variant="secondary-reverse"
              text="FAQ"
              onPress={() => setShowModal(true)}
            />
            <MetLifeButton
              testID="join-us-button"
              style={{ width: "48%" }}
              variant="primary-reverse"
              text="Join Us"
              onPress={() =>
                navigation.navigate("FillDetailsAgent", { from: "BecomeAgent" })
              }
            />
          </View>
        </View>
      </View>
      <CustomModal
        showModal={showModal}
        clickHandler={setShowModal}
        modalTitle="Frequently Asked Questions"
      >
        <FAQ modelClick={() => setShowModal(false)}></FAQ>
      </CustomModal>
    </>
  );
};
