import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { coverLifecare } from "../../../assets/images";
import { heartConnect } from "../../../assets/icons";
import { styles } from "./Card.styles";

export const Card = ({
  image = coverLifecare,
  icon = heartConnect,
  title = "Title",
  description = "Description",
  buttonText = "Button Text",
  onPressButtonText = () => {},
}) => {
  return (
    <>
      <TouchableOpacity
        onPress={onPressButtonText}
        style={[styles.container, styles.shadow]}
      >
        <View style={styles.imageContainer}>
          <Image style={styles.image} source={image} />
        </View>
        <LinearGradient
          style={styles.linearGradient}
          colors={["#A4CE4E", "#0090DA", "#0090DA"]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          locations={[0, 0.6, 0.9]}
          angleCenter={{ x: 0.5, y: 0.5 }}
          useAngle={true}
          angle={270}
        />
        <View style={styles.bottomContainer}>
          <View style={styles.contentContainer}>
            <View style={{ width: 268 }}>
              <Text style={styles.titleText}>{title}</Text>
              <Text style={styles.subtitleText} numberOfLines={2}>
                {description}
              </Text>
            </View>
            <Image style={styles.icon} source={icon} />
          </View>
          <View style={styles.button}>
            <Text style={styles.buttonText}>{buttonText}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </>
  );
};
