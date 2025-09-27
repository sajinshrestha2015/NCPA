import React, { useState, useEffect, useContext, useCallback } from "react";
import {
  Text,
  View,
  TextInput,
  Alert,
  // TouchableOpacity,
  // Image,
  // Keyboard,
  // Alert,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import Toast from "react-native-toast-message";

import { CustomHeader } from "@metlife-one/customheader";
import { Button } from "@metlife-one/button";
import * as assets from "@metlife-one/assets";
import { ValidationModal } from "@metlife-one/validationmodal";
import { UploadDocument } from "@metlife-one/uploaddocument";
import { sumOfArray } from "@metlife-one/helper";
import Config from "react-native-config";
import { Context } from "../../options/context";

import styles from "./DescribeSymptomsStyles";
import { AllActions } from "@metlife-apac/react-context-actions";
import { CONTENT_TYPE, createRequestTypes } from "@metlife-apac/react-api";
import { isEmpty } from "lodash";
const standardFileLimit = 25 * 1000000;

const DescribeSymptoms = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const [clickSkipBtn, setClickSkipBtn] = useState(false);
  const [remainingCount, setRemainingCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [symptom, setSymptom] = useState("");
  const [btnVisible, setBtnVisible] = useState(true);
  const [selectedFiles, setSelectedFiles] = useState([]);

  const store = useSelector((state) => {
    return {
      internationalDoctor: state.internationalDoctor,
    };
  });
  const formData = store?.internationalDoctor?.formData || {};

  const { setInternationalDoctorFormData } = useContext(Context);

  // useEffect(() => {
  //   const keyboardDidShowListener = Keyboard.addListener(
  //     "keyboardDidShow",
  //     () => {
  //       setBtnVisible(false); // or some other action
  //     }
  //   );
  //   const keyboardDidHideListener = Keyboard.addListener(
  //     "keyboardDidHide",
  //     () => {
  //       setBtnVisible(true); // or some other action
  //     }
  //   );

  //   return () => {
  //     keyboardDidHideListener.remove();
  //     keyboardDidShowListener.remove();
  //   };
  // }, []);

  useEffect(() => {
    setSelectedFiles(formData?.files || []);
  }, [formData]);

  useEffect(() => {
    setSymptom(formData?.symptom || "");
    setRemainingCount(formData?.symptom?.length || 0);
  }, []);
  const handleOnChangeText = (val) => {
    setRemainingCount(val.length);
    setSymptom(val);
  };

  const handleConfirmPress = () => {
    setInternationalDoctorFormData({
      ...formData,
      symptom: "",
      files: [],
    });
    setClickSkipBtn(false);

    navigation.navigate("SelectDateTime");
  };

  const handleNextPress = () => {
    const total = sumOfArray(selectedFiles, "fileSize");
    if (remainingCount > 1000) {
      return;
    }
    if (total <= standardFileLimit) {
      setInternationalDoctorFormData({
        ...formData,
        symptom,
        files: selectedFiles,
      });

      navigation.navigate("SelectDateTime");
    } else {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1:
          "Failed to upload file. The total file size should not exceed 25 MB.",
      });
    }
  };

  const actions = useDispatch();
  const handleExitPress = () => {
    navigation.navigate("BottomNavigator", {
      screen: "360Health",
    });
  };
  const handleUploadDocumentPress = async (files) => {
    // const prevFiles = [...selectedFiles];
    // setSelectedFiles([...prevFiles, ...(files || [])]);

    __DEV__ && console.warn("filessssss", files);
    // const files = [
    //   {
    //
    //
    //
    //
    //
    //
    //
    //   },
    // ];
    try {
      const newPathUri = files[0]?.newPathUri || undefined;
      const pathSplit = !isEmpty(newPathUri)
        ? newPathUri.split("/")
        : files[0]?.uri.split("/");
      const filename = pathSplit.pop();
      const response = await fetch(files[0].newPathUri);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onload = () => {
        const fileData = reader.result;
        const base64A = fileData.split(",");

        const data = {
          ...files[0],
          base64: base64A[1],
          data: base64A[1],
          fileName: filename,
          fileSize: files[0]?.size,
          type: files[0]?.type,
          uri: files[0]?.uri,
          name: filename,
        };

        const formDataFormatted = new FormData();
        formDataFormatted.append("file", data, filename);

        setLoading(true);
        AllActions(actions, {
          payload: formDataFormatted,
          options: {
            baseUrl: Config.API_URL,
            method: "post",
            contentType: CONTENT_TYPE.FORM_DATA,
            endPoint: "/international-doctor/upload-documents",
            types: createRequestTypes("UPLOAD_INTERNATIONAL"),
            onSuccess: (res) => {
              setInternationalDoctorFormData({
                ...formData,
                files: [
                  ...selectedFiles,
                  {
                    ...files[0],
                    uri: res?.data?.data?.filePath,
                    path: res?.data?.data?.path,
                  },
                ],
              });

              setLoading(false);
            },
            onFailure: (err) => {
              setLoading(false);
              Toast.show({
                type: "error",
                text1: err?.response?.data?.errDesc || "Failed to upload",
                text2: "Error " + err?.message,
              });
            },
          },
        });
      };
      reader.readAsDataURL(blob);
    } catch (e) {
      __DEV__ && console.log("something worng", e);
    }
  };

  const handleDeleteFilePress = (index) => {
    const prevSelectedFiles = [...selectedFiles];
    prevSelectedFiles.splice(index, 1);
    // setSelectedFiles(prevSelectedFiles);
    setLoading(index);
    AllActions(actions, {
      payload: { file: selectedFiles[index]?.path },
      options: {
        baseUrl: Config.API_URL,
        method: "post",
        contentType: CONTENT_TYPE.JSON,
        endPoint: "/international-doctor/delete-documents",
        types: createRequestTypes("DELETE_INTERNATIONAL"),
        onSuccess: (res) => {
          setLoading(false);
          setInternationalDoctorFormData({
            ...formData,
            files: prevSelectedFiles,
          });
        },
        onFailure: (err) => {
          setLoading(false);
          Toast.show({
            type: "error",
            text1: err?.response?.data?.errDesc || "Failed to upload",
            text2: "Error " + err?.message,
          });
        },
      },
    });
  };

  return (
    <View style={styles.container}>
      <CustomHeader
        showBackBtn={true}
        showCloseBtn={true}
        backHandler={() => navigation.goBack(null)}
        headerType="medium"
        subTitle="Describe your symptoms (optional)"
        isProgressBar={true}
        initial={4}
        final={6}
        exitHandler={handleExitPress}
      />

      <View
        style={[
          styles.safearea,
          {
            paddingBottom: insets?.bottom || wp(4),
          },
        ]}
      >
        <KeyboardAwareScrollView
          keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container1}>
            <Text style={styles.styleTxt}>
              Share any symptoms you’re having. You may also upload any medical
              test results or images of your condition.
            </Text>

            <>
              <TextInput
                testID="describeSymptoms-text-input"
                accessibilityLabel="describeSymptoms-text-input"
                multiline={true}
                style={[
                  styles.styleTxtInput,
                  {
                    borderColor:
                      remainingCount > 1000
                        ? assets.secondaryRedishColor
                        : assets.activePrimaryDarkColor,
                  },
                ]}
                value={symptom}
                onChangeText={(text) => handleOnChangeText(text)}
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
                }/1000 characters left`}
              </Text>
            </>

            <View style={{ marginTop: wp(4) }}>
              <UploadDocument
                loading={loading}
                files={selectedFiles}
                onUploadDocumentPress={handleUploadDocumentPress}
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
          </View>
        </KeyboardAwareScrollView>
        {isEmpty(selectedFiles) && loading == false ? (
          <View style={styles.styleBtn}>
            <Button
              style={styles.skipBtn}
              textStyle={styles.skipTxt}
              bgColor={assets.neutralLightColor}
              fgColor={assets.activePrimaryDarkColor}
              onPress={() => setClickSkipBtn(true)}
              text="Skip"
            />

            <Button
              disabled={loading !== false}
              testID="subumitBtn"
              accessibilityLabel="subumitBtn"
              style={styles.nxtBtn}
              onPress={handleNextPress}
              text="Next"
            />
          </View>
        ) : (
          <View style={styles.styleBtn}>
            <Button
              disabled={loading !== false}
              testID="subumitBtn"
              style={[styles.nxtBtn, { width: wp(92) }]}
              accessibilityLabel="subumitBtn"
              onPress={handleNextPress}
              text="Next"
            />
          </View>
        )}
      </View>

      <ValidationModal
        showModal={clickSkipBtn}
        clickHandler={() => setClickSkipBtn(false)}
        title="Confirm to skip this step?"
        description="Please be prepared to share with the doctor about your symptoms during the appointment. We will not keep any data or documents uploaded."
        primaryButtonText="Confirm"
        onPrimaryButtonPress={handleConfirmPress}
        secondaryButtonText="Cancel"
        onSecondaryButtonPress={() => setClickSkipBtn(false)}
      />
    </View>
  );
};

export default DescribeSymptoms;
