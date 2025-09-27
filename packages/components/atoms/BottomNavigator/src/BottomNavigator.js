import React, { useRef } from "react";
import { Animated, Dimensions, Image, Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { COLORS } from "@metlife-one/colors/src";
import { data } from "./data";
import { styles } from "./BottomNavigator.styles";

const Tab = createBottomTabNavigator();

export const BottomNavigator = ({ navigation ,route}) => {
  const tabOffsetValue = useRef(new Animated.Value(0)).current;
  const screenWidth = Dimensions.get("window").width;
  const tabWidth = screenWidth / data.length;
  return (
    <>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          showLabel: false,
          tabBarStyle: styles.tabBarStyle,
          tabBarItemStyle: styles.tabBarItemStyle,
        }}
      >
        {data.map((d, index) => {
          return (
            <Tab.Screen
              key={d.id}
              options={{
                tabBarIcon: ({ focused }) => (
                  <Image
                    style={[styles.icon, focused && styles.iconFocused]}
                    source={d.img}
                  />
                ),
                tabBarLabel: ({ focused }) => (
                  <Text style={[styles.text, focused && styles.textFocused]}>
                    {d.text}
                  </Text>
                ),
              }}
              listeners={() => ({
                focus: () => {
                  Animated.spring(tabOffsetValue, {
                    toValue: index * tabWidth,
                    useNativeDriver: true,
                  }).start();
                },
              })}
              name={d.text}
              component={d.component}
              initialParams={route.params}
            />
          );
        })}
      </Tab.Navigator>
      <Animated.View
        style={{
          position: "absolute",
          backgroundColor: COLORS.blue2,
          width: tabWidth - 40,
          marginHorizontal: 20,
          height: 4,
          bottom: 86,
          left: 0,
          transform: [{ translateX: tabOffsetValue }],
        }}
      />
    </>
  );
};
