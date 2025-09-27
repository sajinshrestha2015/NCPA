import React, { useRef, useState, useContext } from "react";

import { OnboardingCard } from "@metlife-one/onboardingcard";
import { OnboardingSwipeView } from "@metlife-one/onboardingswipeview";

import { Onboarding1 } from "../../../assets";
import { InternationalDoctorData } from "./InternationalDoctorOnboarding.data";
import { Context } from "../../options/context";

const InternationalDoctorOnboarding = ({ navigation }) => {
  const flatListref = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);

  const { setFirstTimeAccess } = useContext(Context);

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

  const handleBackButton = () => {
    navigation.navigate("BottomNavigator", {
      screen: "360Health",
    });
  };

  const handleBackPress = () => {
    scrollToIndex(currentIndex - 1);
    setCurrentIndex((prevCurrentIndex) => prevCurrentIndex - 1);
  };

  const handleNextPress = () => {
    scrollToIndex(currentIndex + 1);
    setCurrentIndex((prevCurrentIndex) => prevCurrentIndex + 1);
  };

  const renderItem = ({ item }) => {
    return (
      <OnboardingCard
        source={item?.source || Onboarding1}
        title={item?.title}
        onBackButtonPress={handleBackButton}
        contentTitle={item?.contentTitle}
        description={item?.description}
      />
    );
  };

  const handleBookNowButton = () => {
    setFirstTimeAccess();
    navigation.navigate("InternationalDoctor");
  };

  return (
    <OnboardingSwipeView
      flatListref={flatListref}
      data={InternationalDoctorData}
      renderItem={renderItem}
      buttonText="Book Now"
      onButtonPress={handleBookNowButton}
      onMomentumScrollEnd={handleMomentumScrollEnd}
      currentIndex={currentIndex}
      onBackPress={handleBackPress}
      onNextPress={handleNextPress}
    />
  );
};

export default InternationalDoctorOnboarding;
