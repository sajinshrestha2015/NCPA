import React from "react";
import { Image, Text, View } from "react-native";
import { metlifeLogoWhite } from "../../../assets/images";
import { styles } from "./VirtualCard.styles";

export const VirtualCard = ({
  style,
  name = "",
  policyNumber = "",
  validity = "",
  isOverlay = false,
}) => {
  return (
    <View style={[style, styles.container, styles.shadow]}>
      {isOverlay && (
        <View
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backgroundColor: "#FFFFFF99",
            borderRadius: 8,
            zIndex: 100,
          }}
        />
      )}

      <View style={styles.black}>
        <View>
          <Text style={styles.textTitle}>My Life Card</Text>
          <Text style={styles.textName}>{name}</Text>
          <Text style={styles.textDetails}>{policyNumber}</Text>
          <Text style={styles.textValidity}>
            {validity && `Valid Until ${validity}`}
          </Text>
        </View>
        <View>
          <Image style={styles.logo} source={metlifeLogoWhite} />
          <Text style={styles.textFooter}>Navigating life together</Text>
        </View>
      </View>
      <View style={styles.lightBlue} />
      <View style={styles.lightGreen} />
      <View style={styles.blue} />
    </View>
  );
};
