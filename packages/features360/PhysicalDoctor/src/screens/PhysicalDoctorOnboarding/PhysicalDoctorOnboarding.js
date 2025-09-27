import React, { useRef, useState, useEffect, useContext } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { OnboardingCard } from "@metlife-one/onboardingcard";
import { OnboardingSwipeView } from "@metlife-one/onboardingswipeview";

import { Onboarding1 } from "../../../assets";
import { PhysicalDoctorData } from "./PhysicalDoctorOnboarding.data";

import { Context } from "../../options/context";
import { useAuth } from "@metlife-apac/react-hooks";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
import { Platform } from "react-native";

const PhysicalDoctorOnboarding = ({ navigation, route }) => {
  const flatListref = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);

  const { setFirstTimeAccess } = useContext(Context);
  const { profile } = useAuth();
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "home/visit a doctor/np one",
      previousPage: "home/dashboard/np one",
      profile: profile,
    };
    xdmEdgeSendEvent(data);
    const updateHomeTestingInitial = async () => {
      try {
        const getData = await AsyncStorage.getItem("isInitialHomeTesting");
        if (getData === null) {
          await AsyncStorage.setItem(
            "isInitialHomeTesting",
            JSON.stringify(true)
          );
        }
      } catch (e) {}
    };

    updateHomeTestingInitial();
  }, []);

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
      currentPage: "home/visit a doctor/np one",
      previousPage: "home/dashboard/np one",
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
      currentPage: "home/visit a doctor/np one",
      previousPage: "home/dashboard/np one",
      profile: profile,
      type: "other", //<other/download/exit>
    };
    xdmEdgeSendEvent(data);
    scrollToIndex(currentIndex + 1);
    setCurrentIndex((prevCurrentIndex) => prevCurrentIndex + 1);
  };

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
      currentPage: "home/visit a doctor/np one",
      previousPage: "home/dashboard/np one",
      profile: profile,
      type: "other", //<other/download/exit>
    };
    xdmEdgeSendEvent(data);
    setFirstTimeAccess();
    navigation.navigate("SelectMedicalSpecialty", { fromScreen: route?.name });
  };

  return (
    <OnboardingSwipeView
      flatListref={flatListref}
      data={PhysicalDoctorData}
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

export default PhysicalDoctorOnboarding;
