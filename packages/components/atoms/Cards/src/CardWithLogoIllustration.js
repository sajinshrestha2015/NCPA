import React from "react";
import { View, Image, StyleSheet } from "react-native";
import PropTypes from "prop-types";
import { FontedText } from "@metlife-one/fontedtext";
import { COLORS } from "@metlife-one/colors";

const CardWithLogoIllustration = ({
  onTextPress,
  titleLine1,
  titleLine2,
  description,
  linkText,
  cardImage,
}) => {
  return (
    <View style={style.cardContainer}>
      <View style={style.container}>
        <Image source={cardImage} style={style.logoStyle} />
      </View>

      <View style={style.contentContainer}>
        <View style={style.textContainer}>
          <FontedText
            text={titleLine1}
            fontSize={19}
            customTextStyle={{ fontWeight: "bold", lineHeight: 24 }}
          />
          {titleLine2 && (
            <FontedText
              text={titleLine2}
              fontSize={19}
              customTextStyle={{ fontWeight: "bold", lineHeight: 24 }}
            />
          )}
          <FontedText
            text={description}
            fontSize={14}
            numberOfLines={4}
            customTextStyle={{ lineHeight: 21 }}
          />
        </View>

        <FontedText
          text={linkText}
          fontSize={14}
          color={COLORS.blue2}
          customTextStyle={{
            fontWeight: "bold",
            lineHeight: 23,
            paddingLeft: 15,
          }}
          onTextPress={onTextPress}
        />
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  cardContainer: {
    flexDirection: "row",
    height: 152,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    marginBottom: 25,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    paddingVertical: 15,
    paddingRight: 15,
    shadowColor: COLORS.darkgray,
    elevation: 3,
  },
  textContainer: {
    paddingLeft: 15,
  },
  container: {
    flex: 3 / 7,
    justifyContent: "center",
  },
  contentContainer: {
    flex: 4 / 7,
    justifyContent: "space-between",
  },
  logoStyle: {
    height: 152,
    width: 130,
    resizeMode: "contain",
  },
});

CardWithLogoIllustration.propTypes = {
  titleLine1: PropTypes.string,
  titleLine2: PropTypes.string,
  description: PropTypes.string,
  onTextPress: PropTypes.func,
  linkText: PropTypes.string,
  cardImage: PropTypes.any,
};

export { CardWithLogoIllustration };
