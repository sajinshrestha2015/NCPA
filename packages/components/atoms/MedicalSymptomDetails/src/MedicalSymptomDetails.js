import React, { useState } from "react";
import PropTypes from "prop-types";
import { View, Text, TouchableOpacity, Image } from "react-native";
import RNModal from "react-native-modal";
import Pdf from "react-native-pdf";

import styles from "./MedicalSymptomDetailsStyles";
import { pdf1, close } from "../assets";

/**
 * @function HospitalResultCard design used to cards for the result of hospitals details.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const MedicalSymptomDetails = ({
  docs = [],
  onPressEdit,
  title = "Medical Symptoms (optional)",
  message = "",
  ...props
}) => {
  const [isFileVisible, setIsFileVisible] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const toggleFile = (file) => {
    setSelectedFile(file);
    setIsFileVisible((prevIsModalVisible) => !prevIsModalVisible);
  };

  return (
    <View style={styles.cardView} {...props}>
      <View style={styles.container1}>
        <Text style={styles.headingTxt}>{title}</Text>

        <TouchableOpacity
          testID="medicalSymptomDetails-edit-btn"
          accessibilityLabel="medicalSymptomDetails-edit-btn"
          onPress={onPressEdit}
        >
          <Text style={styles.editTxt}>Edit</Text>
        </TouchableOpacity>
      </View>

      <View>
        <Text style={styles.labelTxt}>Note for the Doctor</Text>
        <Text style={styles.msgTxt}>{message}</Text>

        {docs?.length > 0 && (
          <>
            <Text style={styles.labelTxt}>Supplementary document(s)</Text>

            {docs.map((item, index) => (
              <TouchableOpacity
                key={"docs" + index}
                style={styles.styleM}
                onPress={() => toggleFile(item)}
              >
                <View style={styles.styleM1}>
                  <Text style={styles.txtM}>{index + 1}.</Text>
                  <Text style={styles.txtM1}>
                    {item?.name || item?.fileName || ""}
                  </Text>
                </View>

                {item?.type?.includes("image") ? (
                  <Image style={styles.styleImg} source={{ uri: item?.uri }} />
                ) : (
                  <Image style={styles.styleImg} source={pdf1} />
                )}
              </TouchableOpacity>
            ))}
          </>
        )}
      </View>

      <RNModal
        isVisible={isFileVisible}
        statusBarTranslucent={true}
        animationIn={"fadeIn"}
        animationOut={"fadeOut"}
        backdropTransitionOutTiming={0}
        backdropOpacity={1}
        style={styles.previewModal}
      >
        <View style={styles.crossTouch}>
          <TouchableOpacity
            hitSlop={{ top: 10, left: 10, bottom: 10, right: 10 }}
            onPress={() => toggleFile(null)}
          >
            <Image
              source={close}
              style={[styles.crossIcon, { tintColor: "#FFFFFF" }]}
            />
          </TouchableOpacity>
        </View>

        <View style={{ flex: 0.9 }}>
          {selectedFile?.type?.includes("image") ? (
            <Image
              source={{ uri: selectedFile?.uri }}
              style={styles.fileStyle}
            />
          ) : (
            <Pdf
              source={{ uri: selectedFile?.newPathUri }}
              style={{ height: "100%", width: "100%" }}
            />
          )}
        </View>
      </RNModal>
    </View>
  );
};

MedicalSymptomDetails.propTypes = {
  title: PropTypes.string,
  message: PropTypes.any,
  docs: PropTypes.array,
  onPressEdit: PropTypes.func,
};

export default MedicalSymptomDetails;
