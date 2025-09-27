import React, { useState, useContext, useEffect } from "react";
import {
  Text,
  View,
  TextInput,
  Alert,
  // TouchableOpacity,
  // Image,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { sumOfArray, xdmEdgeSendEvent } from "@metlife-one/helper";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { isEmpty } from "lodash";
import Toast from "react-native-toast-message";
import { CustomHeader } from "@metlife-one/customheader";
import { Button } from "@metlife-one/button";
import * as assets from "@metlife-one/assets";
// import { ShowUploadedDocuments } from "@metlife-one/showuploadeddocuments";
import Config from "react-native-config";
// import { upload } from "./assets";
import styles from "./DescribeSymptomsStyles";
import { ValidationModal } from "@metlife-one/validationmodal";
import { Context } from "../../options/context";
import { UploadDocument } from "@metlife-one/uploaddocument";
import { CONTENT_TYPE, createRequestTypes } from "@metlife-apac/react-api";
import { AllActions } from "@metlife-apac/react-context-actions";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "@metlife-apac/react-hooks";
const standardFileLimit = 25 * 1000000;
const DescribeSymptoms = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const actions = useDispatch();
  const [clickSkipBtn, setClickSkipBtn] = useState(false);
  const [remainingCount, setRemainingCount] = useState(0);
  const [symptom, setSymptom] = useState("");

  const store = useSelector((state) => {
    return {
      physicalDoctor: state.physicalDoctor,
    };
  });

  const formData = store?.physicalDoctor?.formData || {};

  useEffect(() => {
    setSelectedFiles(formData?.files || []);
  }, [formData]);
  const { setPhysicalDoctorFormData } = useContext(Context);
  // const createTwoButtonAlert = () => {};
  const { profile, isLoggedIn } = useAuth();
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "describe your symptoms/visit a doctor/np one",
      previousPage: "enter patient information/visit a doctor/np one",
      profile: profile,
      formName: "Vist a doctor form",
      experienceObj: {
        _experience: {
          analytics: {
            event1to100: {
              event18: {
                value: 1,
              },
            },
          },
        },
      },
    };
    xdmEdgeSendEvent(data);
    setSymptom(formData?.symptom || "");
    setRemainingCount(formData?.symptom?.length || 0);
  }, []);

  const handleOnChangeText = (val) => {
    setRemainingCount(val.length);
    setSymptom(val);
  };

  const handleExitPress = () => {
    if (!isLoggedIn) {
      setTimeout(() => {
        actions({ type: "NUDGE_FLAG_ENABLED", payload: {} });
      }, 500);
    }
    navigation.navigate("BottomNavigator", {
      screen: "360Health",
    });
  };

  const handleConfirmPress = () => {
    setPhysicalDoctorFormData({
      ...formData,
      symptom: "",
      files: [],
    });
    setClickSkipBtn(false);
    navigation.navigate("SelectConsultationDate");
  };

  const handleNextPress = () => {
    if (remainingCount > 1000) {
      return;
    }
    const total = sumOfArray(selectedFiles, "fileSize");
    if (total <= standardFileLimit) {
      setPhysicalDoctorFormData({
        ...formData,
        symptom,
        files: selectedFiles,
      });
      const data = {
        eventType: "interactions", //views
        currentPage: "describe your symptoms/visit a doctor/np one",
        previousPage: "enter patient information/visit a doctor/np one",
        profile: profile,
        formName: "Vist a doctor form",
        cta: "Next",
        type: "other",
      };
      xdmEdgeSendEvent(data);
      navigation.navigate("SelectConsultationDate");
    } else {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1:
          "Failed to upload file. The total file size should not exceed 25 MB",
      });
    }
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
      // __DEV__ && console.log(onsole.log("something worng", e);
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
        endPoint: "/physical-doctor/upload-documents",
        types: createRequestTypes("UPLOAD_PHYSICAL"),
        onSuccess: (res) => {
          setPhysicalDoctorFormData({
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
        endPoint: "/physical-doctor/delete-documents",
        types: createRequestTypes("DELETE_PHYSICAL"),
        onSuccess: (res) => {
          setPhysicalDoctorFormData({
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
        initial={5}
        final={8}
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
              Share any symptoms you’re having.
              {/* You may also upload any medical
              test results or images of your condition. */}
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

            {/* <View>
              <TouchableOpacity
                onPress={createTwoButtonAlert}
                style={styles.uploadView}
              >
                <Image
                  resizeMode="contain"
                  source={upload}
                  style={styles.uploadIcon}
                />
                <Text style={styles.editTxt}>Upload Document</Text>
              </TouchableOpacity>
              <Text style={styles.modalChTxt}>
                Accepted File Format: PNG, JPEG, PDF
              </Text>
            </View>

            <ShowUploadedDocuments /> */}
            <View style={{ marginTop: wp(4) }}>
              <UploadDocument
                loading={loading}
                files={selectedFiles}
                onUploadDocumentPress={handleUploadDocumentPress}
                onButtonPress={() => {
                  const data = {
                    eventType: "interactions", //views
                    currentPage: "describe your symptoms/visit a doctor/np one",
                    previousPage:
                      "enter patient information/visit a doctor/np one",
                    profile: profile,
                    formName: "Vist a doctor form",
                    cta: "Upload document",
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
                  currentPage: "describe your symptoms/visit a doctor/np one",
                  previousPage:
                    "enter patient information/visit a doctor/np one",
                  profile: profile,
                  formName: "Vist a doctor form",
                  cta: "Skip",
                  type: "other",
                };
                xdmEdgeSendEvent(data);
                setClickSkipBtn(true);
                const data1 = {
                  eventType: "views", //views
                  currentPage:
                    "confirm to skip/describe your symptoms/visit a doctor/np one",
                  previousPage: "describe your symptoms/visit a doctor/np one",
                  profile: profile,
                  formName: "Vist a doctor form",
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
              "confirm to skip/describe your symptoms/visit a doctor/np one",
            previousPage: "describe your symptoms/visit a doctor/np one",
            profile: profile,
            formName: "Vist a doctor form",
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
              "confirm to skip/describe your symptoms/visit a doctor/np one",
            previousPage: "describe your symptoms/visit a doctor/np one",
            profile: profile,
            formName: "Vist a doctor form",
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

export default DescribeSymptoms;
