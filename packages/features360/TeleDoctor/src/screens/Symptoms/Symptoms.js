import React, { useState, useEffect, useContext } from "react";
import { Text, View, TextInput, Keyboard, Alert } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CustomHeader } from "@metlife-one/customheader";
import { Button } from "@metlife-one/button";
import * as assets from "@metlife-one/assets";
import { ValidationModal } from "@metlife-one/validationmodal";
import { sumOfArray, xdmEdgeSendEvent } from "@metlife-one/helper";
import { Context } from "../../options/context";
import styles from "./Symptoms.styles";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { isEmpty } from "lodash";
import Toast from "react-native-toast-message";
import { UploadDocument } from "@metlife-one/uploaddocument";
import { CONTENT_TYPE, createRequestTypes } from "@metlife-apac/react-api";
import { AllActions } from "@metlife-apac/react-context-actions";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "@metlife-apac/react-hooks";

import Config from "react-native-config";
const standardFileLimit = 25 * 1000000;
const Symptoms = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const actions = useDispatch();
  const [clickSkipBtn, setClickSkipBtn] = useState(false);
  const [btnVisible, setBtnVisible] = useState(true);
  const [remainingCount, setRemainingCount] = useState(0);
  const [symptom, setSymptom] = useState("");

  const store = useSelector((state) => {
    return {
      teleDoctor: state.teleDoctor,
    };
  });

  const formData = store?.teleDoctor?.formData || {};
  useEffect(() => {
    setSelectedFiles(formData?.files || []);
  }, [formData]);
  const { setTeleDoctorFormData } = useContext(Context);
  const { profile } = useAuth();
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "describe your symptoms/tele doc/np one",
      previousPage: "enter patient's information/tele doc/np one",
      profile: profile,
      formName: "Tele Doctor Form",
    };
    xdmEdgeSendEvent(data);

    setSymptom(formData?.symptom || "");
    setRemainingCount(formData?.symptom?.length || 0);
  }, []);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      () => {
        setBtnVisible(false); // or some other action
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => {
        setBtnVisible(true); // or some other action
      }
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const handleOnChangeText = (val) => {
    setRemainingCount(val.length);
    setSymptom(val);
  };

  const handleNextButtonPress = () => {
    const data = {
      eventType: "interactions", //views
      currentPage: "describe your symptoms/tele doc/np one",
      previousPage: "enter patient's information/tele doc/np one",
      profile: profile,
      formName: "Tele Doctor Form",
      cta: "Next",
      type: "other",
    };
    xdmEdgeSendEvent(data);
    if (remainingCount > 1000) {
      return;
    }
    const total = sumOfArray(selectedFiles, "fileSize");

    if (total <= standardFileLimit) {
      setTeleDoctorFormData({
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
          "Failed to upload file. The total file size should not exceed 25 MB",
      });
    }
  };

  const handleConfirmPress = () => {
    setTeleDoctorFormData({
      ...formData,
      symptom: "",
      files: [],
    });
    setClickSkipBtn(false);
    navigation.navigate("SelectDateTime");
  };

  const handleExitPress = () => {
    navigation.navigate("BottomNavigator", {
      screen: "360Health",
    });
  };
  const handleUploadDocumentPress = async (files) => {
    __DEV__ && console.warn("files", files);

    try {
      const newPathUri = files[0]?.newPathUri || undefined;
      const pathSplit = !isEmpty(newPathUri)
        ? newPathUri.split("/")
        : files[0]?.uri.split("/");
      const filename = pathSplit.pop();
      if (files[0]?.base64) {
        const data = {
          ...files[0],
          base64: files[0]?.base64,
          data: files[0]?.base64,
          fileName: filename,
          fileSize: files[0]?.size,
          type: files[0]?.type,
          uri: files[0]?.uri,
          name: filename,
        };

        const formDataFormatted = new FormData();
        formDataFormatted.append("file", data, filename);
        uploadFileFunction(formDataFormatted, files);
      } else {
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

          uploadFileFunction(formDataFormatted, files);
        };
        reader.readAsDataURL(blob);
      }
    } catch (e) {
      // __DEV__ && console.log("something worng", e);
    }
  };

  const uploadFileFunction = (data, files) => {
    setLoading(true);
    AllActions(actions, {
      payload: data,
      options: {
        baseUrl: Config.API_URL,
        method: "post",
        contentType: CONTENT_TYPE.FORM_DATA,
        endPoint: "/tele-doctor/upload-documents",
        types: createRequestTypes("UPLOAD_TELE"),
        onSuccess: (res) => {
          setTeleDoctorFormData({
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

  const handleDeleteFilePress = (index) => {
    const prevSelectedFiles = [...selectedFiles];
    prevSelectedFiles.splice(index, 1);
    setLoading(index);
    AllActions(actions, {
      payload: { file: selectedFiles[index]?.path },
      options: {
        baseUrl: Config.API_URL,
        method: "post",
        contentType: CONTENT_TYPE.JSON,
        endPoint: "/tele-doctor/delete-documents",
        types: createRequestTypes("DELETE_TELE"),
        onSuccess: (res) => {
          setTeleDoctorFormData({
            ...formData,
            files: prevSelectedFiles,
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
        final={7}
        exitHandler={handleExitPress}
      />

      <View style={{ flex: 1, paddingBottom: insets?.bottom || wp(4) }}>
        <KeyboardAwareScrollView
          keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container1}>
            <Text style={styles.styleTxt}>
              Share any symptoms you’re having.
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
                onButtonPress={() => {
                  const data = {
                    eventType: "interactions", //views
                    currentPage: "describe your symptoms/tele doc/np one",
                    previousPage: "enter patient's information/tele doc/np one",
                    profile: profile,
                    formName: "Tele Doctor Form",
                    cta: "Upload Document",
                    type: "other",
                  };
                  xdmEdgeSendEvent(data);
                }}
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
              testID="describeSymptom-skip-btn"
              style={styles.skipBtn}
              textStyle={styles.skipTxt}
              bgColor={assets.neutralLightColor}
              fgColor={assets.activePrimaryDarkColor}
              onPress={() => {
                const data = {
                  eventType: "interactions", //views
                  currentPage: "describe your symptoms/tele doc/np one",
                  previousPage: "enter patient's information/tele doc/np one",
                  profile: profile,
                  formName: "Tele Doctor Form",
                  cta: "Skip",
                  type: "other",
                };
                xdmEdgeSendEvent(data);
                setClickSkipBtn(true);
                const data1 = {
                  eventType: "views", //views
                  currentPage:
                    "confirm to skip/describe your symptoms/tele doc/np one",
                  previousPage: "describe your symptoms/tele doc/np one",
                  profile: profile,
                  formName: "Tele Doctor Form",
                };
                xdmEdgeSendEvent(data1);
              }}
              text="Skip"
            />

            <Button
              disabled={loading !== false}
              testID="subumitBtn"
              accessibilityLabel="subumitBtn"
              style={styles.nxtBtn}
              onPress={handleNextButtonPress}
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
              onPress={handleNextButtonPress}
              text="Next"
            />
          </View>
        )}
        {/* </SafeAreaView> */}
      </View>

      <ValidationModal
        showModal={clickSkipBtn}
        clickHandler={() => {
          setClickSkipBtn(false);
        }}
        title="Confirm to skip this step?"
        description="Please be prepared to share with the doctor about your symptoms during the appointment. We will not keep any data or documents uploaded."
        primaryButtonText="Confirm"
        onPrimaryButtonPress={() => {
          const data = {
            eventType: "interactions", //views
            currentPage:
              "confirm to skip/describe your symptoms/tele doc/np one",
            previousPage: "describe your symptoms/tele doc/np one",
            profile: profile,
            formName: "Tele Doctor Form",
            cta: "Confirm",
            type: "other",
          };
          xdmEdgeSendEvent(data);
          handleConfirmPress();
        }}
        secondaryButtonText="Cancel"
        onSecondaryButtonPress={() => {
          const data = {
            eventType: "interactions", //views
            currentPage:
              "confirm to skip/describe your symptoms/tele doc/np one",
            previousPage: "describe your symptoms/tele doc/np one",
            profile: profile,
            formName: "Tele Doctor Form",
            cta: "Cancel",
            type: "other",
          };
          xdmEdgeSendEvent(data);
          setClickSkipBtn(false);
        }}
      />
    </View>
  );
};

export default Symptoms;
