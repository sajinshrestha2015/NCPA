import React, { useRef, useState, useContext, useEffect } from "react";

import { Context } from "../../options/context";
import { OnboardingCard } from "@metlife-one/onboardingcard";
import { OnboardingSwipeView } from "@metlife-one/onboardingswipeview";

import { Onboarding1 } from "../../../assets";
import { TeleDoctorData } from "./TeleDoctorOnboarding.data";
import { useAuth } from "@metlife-apac/react-hooks";
import { xdmEdgeSendEvent } from "@metlife-one/helper";

const TeleDoctorOnboarding = ({ navigation }) => {
  const flatListref = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);

  const { setFirstTimeAccess } = useContext(Context);
  const { profile } = useAuth();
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
    const data = {
      eventType: "interactions", //views
      cta: "Back",
      currentPage: "home/tele doc/np one",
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
      currentPage: "home/tele doc/np one",
      previousPage: "home/dashboard/np one",
      profile: profile,
      type: "other", //<other/download/exit>
    };
    xdmEdgeSendEvent(data);
    scrollToIndex(currentIndex + 1);
    setCurrentIndex((prevCurrentIndex) => prevCurrentIndex + 1);
  };
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "home/tele doc/np one",
      previousPage: "home/dashboard/np one",
      profile: profile,
    };
    xdmEdgeSendEvent(data);
  }, []);
  const renderItem = ({ item }) => {
    return (
      <OnboardingCard
        source={item?.source || Onboarding1}
        title={item?.title}
        onBackButtonPress={handleBackButton}
        contentTitle={item?.contentTitle}
        description={item?.description}
        styleTitleTxt={{ fontSize: 11 }}
      />
    );
  };

  const handleBookNowButton = () => {
    const data = {
      eventType: "interactions", //views
      cta: "Book now",
      currentPage: "home/tele doc/np one",
      previousPage: "home/dashboard/np one",
      profile: profile,
      type: "other", //<other/download/exit>
    };
    xdmEdgeSendEvent(data);

    setFirstTimeAccess();
    navigation.navigate("TeleDoctor");
  };

  return (
    <OnboardingSwipeView
      flatListref={flatListref}
      data={TeleDoctorData}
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

export default TeleDoctorOnboarding;
