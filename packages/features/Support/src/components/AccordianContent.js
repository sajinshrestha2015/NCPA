import React from "react";
import { Linking, StyleSheet, Text, View } from "react-native";
import PropTypes from "prop-types";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors";

const Details = ({
  detailsTitle = "",
  detailsText = "",
  link = false,
  detailsExt,
}) => {
  const handlePress = () => {
    if (link && detailsText.includes("@")) {
      Linking.openURL(`mailto:${detailsText}`);
    } else if (!detailsExt && link) {
      Linking.openURL(`tel:${detailsText}`);
    } else if (detailsExt && link) {
      Linking.openURL(`tel:${detailsText},${detailsExt}`);
    }
  };
  return (
    <View style={styles.detailsContainer}>
      <Text style={styles.detailsTitle}>{detailsTitle}</Text>
      <Text
        style={[link ? styles.detailsTextLink : styles.detailsTextNoLink]}
        onPress={handlePress}
      >
        {detailsText}
      </Text>
    </View>
  );
};

export const AccordianContent = ({ description, contacts }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.contentDescription}>{description}</Text>
      {contacts &&
        contacts.map((personData, index) => (
          <View style={styles.contactContainer} key={index}>
            <Text style={styles.contactPerson}>{personData.person}</Text>
            <Details
              link
              detailsTitle="Contact No"
              detailsText={personData.phone}
              detailsExt={personData.ext}
            />
            <Details
              detailsTitle="Ext"
              detailsText={personData.ext}
              link={false}
            />
            <Details link detailsTitle="Email" detailsText={personData.email} />
          </View>
        ))}
    </View>
  );
};

AccordianContent.propTypes = {
  description: PropTypes.string,
  contacts: PropTypes.array,
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    paddingVertical: 15,
    paddingHorizontal: 16,
  },
  contentDescription: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    color: COLORS.darkestgray,
    lineHeight: 24,
  },
  contactContainer: {
    paddingTop: 5,
  },
  contactPerson: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 16,
    color: COLORS.darkestgray,
    lineHeight: 23,
    paddingVertical: 10,
  },
  detailsContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 5,
  },
  detailsTitle: {
    width: "20%",
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    color: COLORS.darkgray,
  },
  detailsTextLink: {
    width: "80%",
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 16,
    color: COLORS.blue2,
  },
  detailsTextNoLink: {
    width: "80%",
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 16,
    color: COLORS.darkestgray,
  },
});
