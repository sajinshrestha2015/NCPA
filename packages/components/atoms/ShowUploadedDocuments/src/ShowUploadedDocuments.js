import { Text, View, TouchableOpacity, Image } from "react-native";
import React from "react";
import PropTypes from "prop-types";
import styles from "./ShowUploadedDocumentsStyles";
import { trash, pdf } from "../assets";

/**
 * @function ShowUploadedDocuments design used  to show documents of patients in pdf,img formats
 * @param {Object} props
 * @returns {JSX.Element}
 */

const ShowUploadedDocuments = ({
  customContainerStyle = {},
  documentName = "Document",
  image = pdf,
  showDelete = true,
  onPressDelete,
}) => {
  return (
    <View style={[styles.imgWrapper, customContainerStyle]}>
      <View style={styles.imgWrapper1}>
        <Image resizeMode="contain" source={image} style={styles.styleImg} />
        <Text style={styles.docTxt}>{documentName}</Text>
      </View>
      {showDelete && (
        <TouchableOpacity onPress={onPressDelete}>
          <Image resizeMode="contain" source={trash} style={styles.trashIcon} />
        </TouchableOpacity>
      )}
    </View>
  );
};
ShowUploadedDocuments.propTypes = {
  customContainerStyle: PropTypes.object,
  documentName: PropTypes.string,
  showDelete: PropTypes.bool,
  image: PropTypes.any,
  onPressDelete: PropTypes.func,
};

export default ShowUploadedDocuments;
