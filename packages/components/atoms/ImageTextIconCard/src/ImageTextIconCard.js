import React from "react";
import PropTypes from "prop-types";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { styles } from "./ImageTextIconCard.styles";
import LinearGradient from "react-native-linear-gradient";

//Placeholder Image
import placeholder from "../assets/Group36596/Group36596.png";
import iconplaceholder from "../assets/agent.png";
/**
 * @function EntryCard design used to cards of services listed in the dashboard
 * @param {Object} props
 * @returns {JSX.Element}
 */
const ImageTextIconCard = ({
  ContainerStyle = {},
  cardTitle = "Card Title",
  description = "Description Here",
  onPress = () => __DEV__ && console.log("ImageTextIconCardPress"),
  icon = iconplaceholder,
  footerText,
  image = placeholder,
  ...props
}) => {
  return (
    <TouchableOpacity
      style={[styles.cardContainer, ContainerStyle]}
      onPress={onPress}
      {...props}
    >
      <Image source={image} style={styles.image} />
      <LinearGradient
        colors={["#A4CE4E", "#0090DA", "#0090DA"]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        locations={[0, 0.6, 0.9]}
        angleCenter={{ x: 0.5, y: 0.5 }}
        useAngle={true}
        angle={270}
        style={styles.linearGradient}
      ></LinearGradient>
      <View style={styles.contentContainer}>
        <View
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",

            flexDirection: "column",
          }}
        >
          <View style={styles.marginBottom}>
            <Text style={styles.cardTitleStyle} numberOfLines={2}>
              {cardTitle}
            </Text>
          </View>

          <Text style={styles.descriptionStyle}>{description}</Text>

          {footerText && (
            <View style={styles.eligibleContainer}>
              <Text style={styles.footerText} numberOfLines={1}>
                {footerText}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.mainIconWrapper}>
          <Image source={icon} style={styles.iconStyle} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

ImageTextIconCard.propTypes = {
  ContainerStyle: PropTypes.object,
  cardTitle: PropTypes.string,
  description: PropTypes.string,
  onPress: PropTypes.func,
  icon: PropTypes.any,
  lock: PropTypes.bool,
  footerText: PropTypes.string,
};

export default ImageTextIconCard;
