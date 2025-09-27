import React, { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from "@metlife-apac/react-hooks";
import { MyLifeCard } from "../MyLifeCard/MyLifeCard";
import { EligibilitySplash, MainSplash } from "../MyLifeCardSplash";
import { xdmEdgeSendEvent } from "@metlife-one/helper";

export const MyLifeCardEntry = ({ navigation }) => {
  const { profile, isLoggedIn } = useAuth();
  const [isFirstTime, setIsFirstTime] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const value = await AsyncStorage.getItem("@mylifecard");
        if (value && profile?.hasLifeCard) {
          xdmEdgeSendEvent({
            eventType: "views", //views
            currentPage: "digital card/my life card/np one",
            previousPage: "home/np one",
            profile: profile,
          });
          setIsFirstTime(false);
        } else {
          xdmEdgeSendEvent({
            eventType: "views", //views
            currentPage: "appointment intro/my life card/np one",
            previousPage: "home/np one",
            profile: profile,
          });
          setIsFirstTime(true);
          await AsyncStorage.setItem("@mylifecard", "true");
        }
      } catch (error) {
        console.error(error);
      }
    };
    getData();
  }, [profile]);

  return (
    <>
      {profile?.hasLifeCard !== true && (
        <>
          <EligibilitySplash
            navigation={navigation}
            isLoggedIn={isLoggedIn}
            isPolicyHolder={profile?.policyHolder}
          />
        </>
      )}
      {profile?.hasLifeCard === true && (
        <>
          {isFirstTime && <MainSplash navigation={navigation} />}
          {!isFirstTime && <MyLifeCard navigation={navigation} />}
        </>
      )}
    </>
  );
};
