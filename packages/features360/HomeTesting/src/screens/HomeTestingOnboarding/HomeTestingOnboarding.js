import React, { useRef, useState, useContext, useEffect } from "react";

import { Context } from "../../options/context";
import { OnboardingCard } from "@metlife-one/onboardingcard";
import { OnboardingSwipeView } from "@metlife-one/onboardingswipeview";
import { Edge, ExperienceEvent } from "@adobe/react-native-aepedge";
import { Onboarding1 } from "../../../assets";
import { HomeTestingData } from "./HomeTestingOnboarding.data";
import { useAuth } from "@metlife-apac/react-hooks";
import { Platform } from "react-native";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
const HomeTestingOnboarding = ({ navigation }) => {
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

  const handleBackButton = () => navigation.goBack();

  const handleBackPress = () => {
    const data = {
      eventType: "interactions", //views
      cta: "Back",
      currentPage: "home/home medical test/np one",
      previousPage: "home/dashboard/np one",
      // formName: "Home Testing Form",
      profile: profile,
      type: "other", //<other/download/exit>
    };
    xdmEdgeSendEvent(data);
    scrollToIndex(currentIndex - 1);
    setCurrentIndex((prevCurrentIndex) => prevCurrentIndex - 1);
  };

  const handleNextPress = () => {
    const data = {
      eventType: "interactions", //views
      cta: "Next",
      currentPage: "home/home medical test/np one",
      previousPage: "home/dashboard/np one",
      // formName: "Home Testing Form",
      profile: profile,
      type: "other", //<other/download/exit>
    };
    xdmEdgeSendEvent(data);
    scrollToIndex(currentIndex + 1);
    setCurrentIndex((prevCurrentIndex) => prevCurrentIndex + 1);
  };
  const { profile } = useAuth();
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "home/home medical test/np one",
      previousPage: "home/dashboard/np one",
      // formName: "Home Testing Form",
      profile: profile,
    };
    xdmEdgeSendEvent(data);
  }, []);

  const renderItem = ({ item }) => {
    return (
      <OnboardingCard
        source={item?.source}
        title={item?.title}
        onBackButtonPress={handleBackButton}
        contentTitle={item?.contentTitle}
        description={item?.description}
      />
    );
  };

  const handleBookNowButton = () => {
    const data = {
      eventType: "interactions", //views
      cta: "Book now",
      currentPage: "home/home medical test/np one",
      previousPage: "home/dashboard/np one",
      // formName: "Home Testing Form",
      profile: profile,
      type: "other", //<other/download/exit>
    };
    xdmEdgeSendEvent(data);
    setFirstTimeAccess();
    navigation.navigate("HomeTesting");
  };

  return (
    <OnboardingSwipeView
      flatListref={flatListref}
      data={HomeTestingData}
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

export default HomeTestingOnboarding;
