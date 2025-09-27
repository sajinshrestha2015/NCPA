import React, { useState, useRef, useEffect } from "react";
import {
  View,
  ScrollView,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  Animated,
  Platform,
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import { HeaderInnerPage } from "@metlife-one/header";
import { Button } from "@metlife-one/button";
import { PathwayInformation } from "@metlife-one/pathwayinformation";
import * as assets from "@metlife-one/assets";
import { useAuth } from "@metlife-apac/react-hooks";

import {
  Back,
  EarlyDiagnosis,
  FinancialCarepathway,
  HealthPathway,
  Next,
  OngoingCarepathway,
  Prevention1Pathway,
  PreventionPathway,
  Treatment2Pathway,
  TreatmentPathway,
} from "../../../assets";
import styles from "./Health360Details.Styles";

import { Health360Data, PathwayInformationData } from "./Health360Details.data";

const deviceWidth = Dimensions.get("screen").width;
const itemWidth = deviceWidth - 2 * wp(18) - wp(4);

const Health360Details = ({ navigation, route }) => {
  const show = route.params;
  const flatRef = useRef(null);
  const scrollviewRef = useRef(null);

  const fade = useRef(new Animated.Value(0)).current;

  const [isManual, setIsManual] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(show?.page || 0);
  const [currentScrollPosition, setCurrentScrollPosition] = useState(0);

  const { profile } = useAuth();

  const scrollToIndexFunc = (idx, animateVal) => {
    flatRef?.current?.scrollToIndex({
      index: idx,
      animated: animateVal,
      viewPosition: 0,
    });
  };

  const handleAutoScrollMainView = (offsetY) => {
    setTimeout(() => {
      scrollviewRef?.current?.scrollTo({
        y: offsetY,
        animated: true,
        useNativeDriver: true,
      });
    }, 1000);
  };

  const handleMainScrollView = (event) =>
    setCurrentScrollPosition(event?.nativeEvent?.contentOffset?.y || 0);

  const handleMomentumScrollEnd = (event) => {
    let contentOffset = event?.nativeEvent?.contentOffset;
    let viewSize = event?.nativeEvent?.layoutMeasurement;
    let pageNum = Math.floor(contentOffset?.x / viewSize?.width);

    if (!isManual) {
      if (
        currentIndex === PathwayInformationData.length - 1 &&
        currentIndex === pageNum
      ) {
        setCurrentIndex(0);
        if (Platform.OS === "ios") {
          handleAutoScrollMainView(0);
        }
      } else {
        if (pageNum === -1) {
          setCurrentIndex(PathwayInformationData.length - 1);
          if (currentScrollPosition === 0) {
            handleAutoScrollMainView(270);
          }
        } else {
          setCurrentIndex(pageNum);
          if (pageNum === 0) {
            handleAutoScrollMainView(0);
          } else {
            if (currentScrollPosition === 0) {
              handleAutoScrollMainView(270);
            }
          }
        }
      }
    }
  };

  const handleNextPress = () => {
    setIsManual(true);
    if (currentIndex < PathwayInformationData.length - 1) {
      setCurrentIndex(currentIndex + 1);
      scrollToIndexFunc(currentIndex + 1, true);

      if (currentScrollPosition === 0) {
        handleAutoScrollMainView(270);
      }
    } else {
      setCurrentIndex(0);
      scrollToIndexFunc(0, false);

      handleAutoScrollMainView(0);
    }
  };

  const handleBackPress = () => {
    setIsManual(true);

    if (currentIndex === 0) {
      setCurrentIndex(PathwayInformationData.length - 1);
      scrollToIndexFunc(PathwayInformationData.length - 1, false);

      if (currentScrollPosition === 0) {
        handleAutoScrollMainView(270);
      }
    } else {
      setCurrentIndex(currentIndex - 1);
      scrollToIndexFunc(currentIndex - 1, true);
      if (currentIndex - 1 === 0) {
        handleAutoScrollMainView(0);
      } else {
        if (currentScrollPosition === 0) {
          handleAutoScrollMainView(270);
        }
      }
    }
  };

  const getSource = () => {
    switch (currentIndex) {
      case 0:
        return { img: HealthPathway };
      case 1:
        return {
          img: Prevention1Pathway,
          color: [assets.secondaryPurplishColor],
          txtColor: assets.secondaryPurplishColor,
        };
      case 2:
        return {
          img: EarlyDiagnosis,
          color: ["#18A5F8"],
          txtColor: "#18A5F8",
        };
      case 3:
        return {
          img: TreatmentPathway,
          color: [assets.primaryDarkColor, assets.primaryDarkColor],
          txtColor: assets.textDarkColor,
        };
      case 4:
        return {
          img: OngoingCarepathway,
          color: [assets.primaryLightColor, assets.primaryLightColor],
          txtColor: assets.textDarkColor,
        };
      case 5:
        return {
          img: FinancialCarepathway,
          color: [assets.secondaryTealishColor],
          txtColor: assets.textDarkColor,
        };
      default:
        return { img: HealthPathway, color: assets.primaryDarkColor };
    }
  };

  const renderImageItem = ({ item, index }) => {
    const opacity = fade.interpolate({
      inputRange: [
        (index - 1) * itemWidth,
        index * itemWidth,
        (index + 1) * itemWidth,
      ],
      outputRange: [0, 1, 0],
    });

    return (
      <Animated.View style={[styles.centerImgContainer, { opacity }]}>
        <Text style={styles.imgTxt}>{item?.heading || ""}</Text>
      </Animated.View>
    );
  };

  const renderPathInfoData = () => {
    if (currentIndex === 0) return null;

    const pathwayInfo = PathwayInformationData[currentIndex];

    return (
      <PathwayInformation
        titleBoxColor={getSource().color}
        title={pathwayInfo?.title}
        titleTxtColor={getSource().txtColor}
        description={pathwayInfo?.description}
        basicData={pathwayInfo?.basicData}
        standardData={pathwayInfo?.standardData}
        premiumData={pathwayInfo?.premiumData}
        diamondData={pathwayInfo?.diamondData}
        tier={profile?.healthSubscriptionLevel?.toUpperCase()}
      />
    );
  };

  const handleScroll = (event) => {
    setIsManual(false);
    const { contentOffset, layoutMeasurement, contentSize } = event.nativeEvent;
    if (contentOffset.x >= contentSize.width - layoutMeasurement.width) {
      flatRef.current.scrollToIndex({ index: 0, animated: false });
    } else if (contentOffset.x <= 0) {
      flatRef.current.scrollToIndex({
        index: PathwayInformationData.length - 1,
        animated: false,
      });
    }
  };

  return (
    <View style={styles.main}>
      <HeaderInnerPage
        showLoginButton={false}
        title="360Health"
        showCloseButton={false}
        onPressBack={() => navigation.goBack()}
      />

      <ScrollView
        testID="health360Details-scroll-view"
        accessibilityLabel="health360Details-scroll-view"
        ref={scrollviewRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 15 }}
        onScroll={handleMainScrollView}
        scrollEventThrottle={16}
      >
        <View style={styles.padding}>
          <Text style={styles.queTxt}>What is MetLife 360Health?</Text>

          <View style={styles.top1}>
            <Text style={styles.ansTxt}>
              MetLife 360Health provides a comprehensive solution that cares for
              your mental, physical, financial and social health.
            </Text>
          </View>

          <View style={styles.top2}>
            <Text style={styles.ansTxt}>
              Our end-to-end solution helps you through 5 key aspects of
              managing your well-being:
            </Text>
          </View>

          <View>
            {Health360Data.map((item, index) => (
              <View key={index} style={styles.pointView}>
                <View style={styles.dot} />

                <Text style={styles.ansTxt}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        <View>
          <Text style={styles.styleTxt}>
            The 5 care pathways of{"\n"}360Health
          </Text>

          <Text style={styles.styleTxt1}>
            Tap / Swipe below stages to view details
          </Text>

          <View style={styles.paddingTop}>
            <View>
              <View style={{ alignItems: "center" }}>
                <Image
                  resizeMode="contain"
                  source={getSource().img}
                  style={styles.styleImg}
                />
              </View>

              <View style={styles.row}>
                <TouchableOpacity
                  testID="health360Details-back-btn"
                  accessibilityLabel="health360Details-back-btn"
                  onPress={handleBackPress}
                  style={{
                    width: wp(4) + wp(6) + wp(4) + wp(2),
                  }}
                >
                  <Image
                    resizeMode="contain"
                    source={Back}
                    style={[styles.icon]}
                  />
                </TouchableOpacity>

                <View style={{ width: itemWidth }}>
                  <Animated.FlatList
                    getItemLayout={(_, index) => ({
                      length: itemWidth,
                      offset: itemWidth * index,
                      index,
                    })}
                    testID={"health360Details-flat-list"}
                    accessibilityLabel={"health360Details-flat-list"}
                    ref={flatRef}
                    horizontal
                    initialScrollIndex={currentIndex}
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    data={PathwayInformationData}
                    keyExtractor={(item, index) => `${item.title}${index}`}
                    renderItem={renderImageItem}
                    onScrollEndDrag={handleScroll}
                    onScroll={Animated.event(
                      [{ nativeEvent: { contentOffset: { x: fade } } }],
                      { useNativeDriver: true }
                    )}
                    onMomentumScrollEnd={handleMomentumScrollEnd}
                  />
                </View>

                <TouchableOpacity
                  testID="health360Details-next-btn"
                  accessibilityLabel="health360Details-next-btn"
                  onPress={handleNextPress}
                  style={{
                    width: wp(4) + wp(6) + wp(4) + wp(2),
                    alignItems: "flex-end",
                  }}
                >
                  <Image
                    resizeMode="contain"
                    source={Next}
                    style={[styles.icon]}
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={{ marginTop: hp(4.3) }}>{renderPathInfoData()}</View>

            {currentIndex > 0 && (
              <View style={styles.top3}>
                <Button
                  testID="subumitBtn"
                  accessibilityLabel="subumitBtn"
                  text="View All 360Health Services"
                  onPress={() => navigation.navigate("360Health")}
                  primary={true}
                  whiteReversed={false}
                />
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default Health360Details;
