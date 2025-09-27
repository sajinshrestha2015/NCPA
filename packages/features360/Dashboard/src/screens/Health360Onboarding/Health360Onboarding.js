import React, { useRef, useState, useEffect, useContext } from "react";

import { Context, Provider } from "../../options/context";

import { OnboardingCard } from "@metlife-one/onboardingcard";
import { OnboardingSwipeView } from "@metlife-one/onboardingswipeview";

import { Health360OnboardingData } from "./Health360Onboarding.data";

const Onboarding = ({ navigation, route }) => {
  const flatListref = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);

  const { setFirstTimeAccess } = useContext(Context);

  useEffect(
    () =>
      navigation.addListener("beforeRemove", (e) => {
        // Prevent default behavior of leaving the screen
        e.preventDefault();
        navigation.navigate("Home");
      }),
    [navigation]
  );

  const scrollToIndex = (index) => {
    flatListref?.current?.scrollToIndex({
      index,
      animated: true,
      viewPosition: 0,
    });
  };

  const handleMomentumScrollEnd = (event) => {
    let contentOffset = event?.nativeEvent?.contentOffset;
    let viewSize = event?.nativeEvent?.layoutMeasurement;

    let pageNum = Math.floor(contentOffset?.x / viewSize?.width);

    setCurrentIndex(pageNum);
  };

  const handleBackPress = () => {
    scrollToIndex(currentIndex - 1);
    setCurrentIndex((prevCurrentIndex) => prevCurrentIndex - 1);
  };

  const handleNextPress = () => {
    scrollToIndex(currentIndex + 1);
    setCurrentIndex((prevCurrentIndex) => prevCurrentIndex + 1);
  };

  const handleDonePress = () => {
    setFirstTimeAccess();
    if (route?.params?.fromRoute === "learnMore") {
      navigation.navigate("Health360Details");
    } else {
      navigation.navigate("360Health");
    }
  };

  const renderItem = ({ item }) => {
    return (
      <OnboardingCard
        source={item?.source || null}
        title={item?.title}
        onBackButtonPress={() => navigation.navigate("Home")}
        contentTitle={item?.contentTitle}
        description={item?.description}
        subTxt={item?.subTxt}
        showSubTxt={true}
      />
    );
  };

  return (
    <OnboardingSwipeView
      flatListref={flatListref}
      data={Health360OnboardingData}
      renderItem={renderItem}
      buttonText="Book Now"
      onMomentumScrollEnd={handleMomentumScrollEnd}
      currentIndex={currentIndex}
      onBackPress={handleBackPress}
      onNextPress={handleNextPress}
      onDonePress={handleDonePress}
      hasBookNow={false}
    />
  );
};

const Health360Onboarding = (props) => (
  <Provider>
    <Onboarding {...props} />
  </Provider>
);

export default Health360Onboarding;
