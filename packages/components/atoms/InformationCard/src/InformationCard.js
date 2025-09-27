import React, { useState } from "react";
import PropTypes from "prop-types";
import { View, Text, TouchableOpacity, Image } from "react-native";

import styles from "./InformationCardStyles";

/**
 * @function InfomationCard design used to show the detai information of patient/others.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const InfomationCard = ({
  customContainerStyle = {},
  data = [
    {
      title: "a",
      value: "b",
    },
  ],
  title = "Patient Information",
  label = "title",
  value = "value",
  showNote = false,
  showEdit = false,
  onPressEdit,
  key = "key",
  editTestId = "informationcard-edit-btn",
  children = <></>,

  ...props
}) => {
  const infoDetails = ({ label, value }) => {
    return (
      <View style={styles.infoWrapper}>
        <View style={styles.titleView}>
          <Text style={styles.titleTxt}>{label}</Text>
        </View>
        <View style={styles.valueView}>
          <Text style={styles.valueTxt}>{value}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.cardView} key={key} {...props}>
      <View style={styles.container1}>
        <Text style={styles.headingTxt}>{title}</Text>
        {showEdit && (
          <TouchableOpacity
            testID={editTestId}
            accessibilityLabel={editTestId}
            onPress={onPressEdit}
          >
            <Text style={styles.editTxt}>Edit</Text>
          </TouchableOpacity>
        )}
      </View>
      <View>
        {showNote && (
          <Text style={styles.noteTxt}>
            The doctor’s office will call to confirm your appointment within
            <Text style={styles.noteTxt1}> 2 business days.</Text>
          </Text>
        )}

        {children && <View style={styles.marginTop}>{children}</View>}

        {data.map((item, index) => (
          <View key={`infoDetail-${index}`}>
            {infoDetails({ label: item.title, value: item.value })}
          </View>
        ))}
      </View>
    </View>
  );
};

InfomationCard.propTypes = {
  customContainerStyle: PropTypes.object,
  title: PropTypes.string,
  label: PropTypes.string,
  value: PropTypes.string,
  data: PropTypes.array,
  showNote: PropTypes.bool,
  showEdit: PropTypes.bool,
  showEdit: PropTypes.bool,
  onPressEdit: PropTypes.func,
  children: PropTypes.element,
};

export default InfomationCard;
