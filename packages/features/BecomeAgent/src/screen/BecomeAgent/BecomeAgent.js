import React, { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BecomeAgentOnboarding } from "../BecomeAgentOnboarding/BecomeAgentOnboarding";
import { ChooseApplication } from "../ApplicationScreen/ChooseApplication";

export const BecomeAgent = ({ navigation }) => {
  const [isFirstTime, setIsFirstTime] = useState(null);

  useEffect(() => {
    const getData = async () => {
      try {
        const value = await AsyncStorage.getItem("@become-agent-screen");
        if (value) {
          setIsFirstTime(false);
        } else {
          setIsFirstTime(true);
          await AsyncStorage.setItem("@become-agent-screen", "true");
        }
      } catch (error) {
        console.error(error);
      }
    };
    getData();
  }, []);

  return (
    <>
      {isFirstTime && <BecomeAgentOnboarding navigation={navigation} />}
      {!isFirstTime && <ChooseApplication navigation={navigation} />}
    </>
  );
};
