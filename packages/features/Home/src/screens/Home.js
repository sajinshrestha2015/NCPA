import React from "react";
import { View /*, Button*/ } from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import { Pill } from "@metlife-one/pill";
import { StatusBar } from "@metlife-one/statusbar";

const Home = ({ navigation }) => {
  const onPress = () => {};

  return (
    <View>
      <StatusBar></StatusBar>
      <MetLifeButton text="Press Me 123" />
      <Pill
        text="Pill"
        onPress={onPress}
        type="retainBg"
        iconType="filter"
        iconPosition="right"
      />
      {/* 
      <Button
          title="Go to Jane's profile"
          onPress={() =>
            // navigation.navigate('Profile', { name: 'Jane' })
            navigation.navigate('Otp')
          }
        />
        <Button
          title="About Us"
          onPress={() =>
            navigation.navigate('AboutUs', { name: 'Test 123' })
          }
        /> */}
    </View>
  );
};

export { Home };
