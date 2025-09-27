import React, { useState, useEffect, useCallback } from "react";
import PropTypes from "prop-types";
import { View, Text, ScrollView, TextInput, Alert } from "react-native";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import Toast from "react-native-toast-message";

import * as assets from "@metlife-one/assets";
import { Modal } from "@metlife-one/modal";
import { UploadDocument } from "@metlife-one/uploaddocument";
import { sumOfArray } from "@metlife-one/helper";

import styles from "./EditMedicalSymptomsModalStyles";
import { Button } from "@metlife-one/button/src";

//import styles from "./EditMedicalSymptomModalStyles";
/**
 * @function EditMedicalSymptomsModal design used  to edit medical symptoms informations.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const standardFileLimit = 25 * 1000000;

const EditMedicalSymptomsModal = ({
  showCross = false,
  showModal = false,
  clickHandler = () => {},
  title = "Medical Symptoms (optional)",
  inputValue = "",
  onSavePress = () => {},
  hasUpload = false,
  docs = [],
  onUpdateDocFiles = () => {},
  loading = false,
  handleDeleteFilePress = () => {},
  onClickClearAll = () => {},
  ...props
}) => {
  const [remainingCount, setRemainingCount] = useState(0);
  const [symptom, setSymptom] = useState("");

  useEffect(() => {
    setSymptom(inputValue);
    setRemainingCount(inputValue?.length || 0);
  }, [inputValue, showModal]);

  const onChangeText = (text) => {
    setRemainingCount(text.length);
    setSymptom(text);
  };

  const handleSaveButtonPress = () => {
    const total = sumOfArray(docs, "fileSize");

    if (total <= standardFileLimit) {
      if (remainingCount <= 1000) {
        onSavePress(symptom);
      }
    } else {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1:
          "Failed to upload file. The total file size should not exceed 25 MB.",
      });
    }
  };

  const handleClosePress = () => {
    const total = sumOfArray(docs, "fileSize");

    if (total <= standardFileLimit) {
      clickHandler();
    } else {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1:
          "Failed to upload file. The total file size should not exceed 25 MB.",
      });
    }
  };

  return (
    <Modal
      showCross={showCross}
      isVisible={showModal}
      onPressClose={handleClosePress}
      onPressBackdrop={handleClosePress}
      customContainerStyle={{
        height: hp(100),
      }}
      title={"Edit"}
      {...props}
    >
      <View style={{ height: hp(73), paddingTop: hp(2) }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.modalView}>
            <View style={styles.titleWrapper}>
              <Text style={styles.modalTitle}>{title}</Text>

              <Text
                style={styles.editTxt}
                onPress={() => {
                  onClickClearAll();
                  onChangeText("");
                }}
              >
                Clear all
              </Text>
            </View>

            <TextInput
              testID="editMedicalSymptomsModal-input-text"
              accessibilityLabel="editMedicalSymptomsModal-input-text"
              multiline={true}
              style={[
                styles.medicalTxtInput,
                {
                  borderColor:
                    remainingCount > 1000
                      ? assets.secondaryRedishColor
                      : assets.activePrimaryDarkColor,
                },
              ]}
              value={symptom}
              onChangeText={onChangeText}
              maxLength={1001}
              placeholder="Please describe how your symptoms feel, how intense and how often they occur (optional)"
              placeholderTextColor={assets.neutralDarkestColor}
            />

            <Text
              style={[
                styles.modalChTxt,
                {
                  color:
                    remainingCount > 1000
                      ? assets.secondaryRedishColor
                      : assets.neutralDarkestColor,
                },
              ]}
            >
              {`${
                remainingCount <= 1000 ? 1000 - remainingCount : 0
              }/1000 characters left`}{" "}
            </Text>

            {hasUpload && (
              <View style={{ marginTop: wp(4) }}>
                <UploadDocument
                  loading={loading}
                  files={docs}
                  onUploadDocumentPress={onUpdateDocFiles}
                  onDeleteFilePress={(index) => {
                    Alert.alert("Are you sure?", "", [
                      {
                        text: "Delete",
                        onPress: () => {
                          handleDeleteFilePress(index);
                        },
                      },
                      {
                        text: "Cancel",
                        onPress: () => {},
                      },
                    ]);
                  }}
                />
              </View>
            )}
          </View>
        </ScrollView>
      </View>

      <View
        style={[
          styles.bottom,
          {
            height: hp(100) - hp(10) - hp(10),
            paddingTop: wp(4),
          },
        ]}
      >
        <Button
          disabled={loading !== false}
          testID="editMedicalSymptomsModal-save-btn"
          accessibilityLabel="editMedicalSymptomsModal-save-btn"
          text="Save"
          onPress={handleSaveButtonPress}
        />
      </View>
    </Modal>
  );
};

EditMedicalSymptomsModal.propTypes = {
  title: PropTypes.string,
  onPress: PropTypes.func,
  onPressDelete: PropTypes.func,
  inputValue: PropTypes.string,
  onSavePress: PropTypes.func,
  hasUpload: PropTypes.bool,
  docs: PropTypes.array,
  onUpdateDocFiles: PropTypes.func,
};

export default EditMedicalSymptomsModal;
