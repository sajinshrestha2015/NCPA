import React, { useState, useContext, useRef, useEffect } from "react";
import { View, Text, Animated } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Toast from "react-native-toast-message";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import moment from "moment";

import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { InformationCard } from "@metlife-one/informationcard";
import { EditInformationModal } from "@metlife-one/editinformationmodal";
import { CheckBox } from "@metlife-one/checkbox";
import { Button } from "@metlife-one/button";
import { MedicalSymptomDetails } from "@metlife-one/medicalsymptomdetails";
import { EditMedicalSymptomsModal } from "@metlife-one/editmedicalsymptomsmodal";
import { Loader } from "@metlife-one/loader";
import { PopupTandC } from "@metlife-one/termsandcondition";
import Config from "react-native-config";
import { Context } from "../../options/context";
import styles from "./InternationalDoctorConfirmation.styles";
import { useAuth } from "@metlife-apac/react-hooks";
import { AllActions } from "@metlife-apac/react-context-actions";
import { CONTENT_TYPE, createRequestTypes } from "@metlife-apac/react-api";
import { TextWithValue } from "@metlife-one/textwithvalue";
import { isEmpty } from "lodash";
const contactCode = "+977";

const InternationalDoctorConfirmation = ({ navigation }) => {
  const actions = useDispatch();
  const insets = useSafeAreaInsets();

  const scrolling = useRef(new Animated.Value(0)).current;
  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(1);

  const [openMedicalSymptomEdit, setOpenMedicalSymptomEdit] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [editPatientDetails, setEditPatientDetails] = useState(false);
  const [editContactDetails, setEditContactDetails] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingForDeleteFiles, setLoadingForDeleteFiles] = useState(false);

  const { setInternationalDoctorFormData, saveInternationalDoctorData } =
    useContext(Context);

  const store = useSelector((state) => {
    return { internationalDoctor: state.internationalDoctor };
  });

  const formData = store?.internationalDoctor?.formData || {};

  const patientInfo = [
    {
      title: "Patient Name",
      value: formData?.patientName || "",
    },
    {
      title: "Contact Number",
      value: `${contactCode} ${formData?.patientNumber || ""}`,
    },
    {
      title: "Contact Email",
      value: formData?.contactEmail || "",
    },
  ];

  const contactInfo = [
    {
      title: "Name",
      value: formData?.contactName || "",
    },
    {
      title: "Contact Number",
      value: `${contactCode} ${formData?.contactNumber || ""}`,
    },
    {
      title: "Contact Email",
      value: formData?.contactEmail1 || "",
    },
  ];

  const BookingDetails = [
    {
      title: "Medical Concern / Specialty",
      value: `${formData?.medicalConcern?.name || ""}`,
    },

    {
      title: "Selected doctor",
      value: `${formData?.doctor?.name || ""}`,
    },

    {
      title: "Date",
      value: formData?.preferredDate
        ? `${moment(formData?.preferredDate, "YYYY=MM-DD").format(
            "D"
          )} ${moment(formData?.preferredDate, "YYYY=MM-DD").format(
            "MMMM"
          )}, ${moment(formData?.preferredDate, "YYYY=MM-DD").format("YYYY")}`
        : "",
    },
  ];

  const handleExitPress = () => {
    navigation.navigate("BottomNavigator", {
      screen: "360Health",
    });
  };

  const handleCheckPress = () => setIsChecked(!isChecked);

  const handleSavePress = (values) => {
    let newData = {};
    if (formData?.samePatientInfo) {
      newData.contactName = values?.patientName || "";
      newData.contactNumber = values?.patientNumber || "";
      newData.contactEmail1 = values?.contactEmail?.trim() || "";
      newData.samePatientInfo = true;
    }

    if (editPatientDetails) {
      setInternationalDoctorFormData({
        ...formData,
        patientName: values?.patientName || "",
        patientNumber: values?.patientNumber || "",
        contactEmail: values?.contactEmail?.trim() || "",
        ...newData,
      });
      setEditPatientDetails(false);

      Toast.show({
        type: "success",
        text1: "The patient information has been updated.",
      });
    } else {
      setInternationalDoctorFormData({
        ...formData,
        contactName: values?.contactName || "",
        contactNumber: values?.contactNumber || "",
        contactEmail1: values?.contactEmail1?.trim() || "",
        samePatientInfo: false,
      });
      setEditContactDetails(false);

      Toast.show({
        type: "success",
        text1: "The contact information has been updated.",
      });
    }
  };

  const { profile } = useAuth();

  const handleSaveSymptomPress = (text) => {
    setInternationalDoctorFormData({
      ...formData,
      symptom: text,
    });
    setOpenMedicalSymptomEdit(false);

    setTimeout(() => {
      Toast.show({
        type: "success",
        text1: "Medical symptoms and files have been updated.",
      });
    }, 1000);
  };
  const [initialData, setInitialData] = useState([]);

  useEffect(() => {
    //for modal on edit files cross button check
    setInitialData(formData?.files);
  }, []);

  const handleUploadDocumentPress = async (files) => {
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

        setLoadingForDeleteFiles(true);
        AllActions(actions, {
          payload: formDataFormatted,
          options: {
            baseUrl: Config.API_URL,
            method: "post",
            contentType: CONTENT_TYPE.FORM_DATA,
            endPoint: "/international-doctor/upload-documents",
            types: createRequestTypes("UPLOAD_INTERNATIONAL"),
            onSuccess: (res) => {
              setLoadingForDeleteFiles(false);
              setInternationalDoctorFormData({
                ...formData,
                files: [
                  ...(formData?.files ? formData?.files : []),
                  {
                    ...files[0],
                    uri: res?.data?.data?.filePath,
                    path: res?.data?.data?.path,
                  },
                ],
              });
            },
            onFailure: (err) => {
              setLoadingForDeleteFiles(false);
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
      // __DEV__ && console.log("something worng", e);
    }
  };
  const handleSubmitPress = () => {
    if (isChecked) {
      let payload = {
        ...formData,
        medicalConcernSlug: formData?.medicalConcern?.slug || "",
        patientName: formData?.patientName || "",
        patientNumber: formData?.patientNumber || "",
        contactEmail: formData?.contactEmail || "",
        contactName: formData?.contactName || "",
        contactNumber: formData?.contactNumber || "",
        samePatientInfo: formData?.samePatientInfo || false,
        doctor: formData?.doctor?.slug || "",
        symptom: formData?.symptom || "",
        preferredDate: formData?.preferredDate || "",
        consultationTime: formData?.consultationTime || "",
        total: formData?.doctor?.consultation_charge || 20,
        TNC: true,
      };

      /**
       * Just to not sent relationship when patientType Myself is select
       */
      if (formData?.patientType === "Others") {
        payload.relationship = formData?.relationship || "";
      }

      setLoading(true);

      saveInternationalDoctorData(payload, {
        onSuccess: (res) => {
          setLoading(false);
          navigation.navigate("CompletedScreen");
          // setTransactionId(res?.data?.data?.order_id || "");
          // setRedirectUrl(res?.data?.data?.redirect_url || "");
        },
        onFailure: (err) => {
          setLoading(false);
          // Toast.show({
          //   type: "error",
          //   visibilityTime: 8000,
          //   text1: "Failed to generate transaction id.",
          // });
        },
      });
    } else {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1:
          "Please agree to the Terms and Conditions and Privacy Statement.",
      });
    }
  };

  const handleDeleteFilePress = (index) => {
    const prevSelectedFiles = [...formData?.files];
    prevSelectedFiles.splice(index, 1);
    setLoadingForDeleteFiles(index);
    AllActions(actions, {
      payload: { file: formData?.files[index]?.path },
      options: {
        baseUrl: Config.API_URL,
        method: "post",
        contentType: CONTENT_TYPE.JSON,
        endPoint: "/international-doctor/delete-documents",
        types: createRequestTypes("DELETE_INTERNATIONAL"),
        onSuccess: (res) => {
          setLoadingForDeleteFiles(false);
          setInternationalDoctorFormData({
            ...formData,
            files: prevSelectedFiles,
          });
        },
        onFailure: (err) => {
          setLoadingForDeleteFiles(false);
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
    <>
      {loading && <Loader type="Preloader" />}

      <View style={styles.mainContainer}>
        <Animated.ScrollView
          contentContainerStyle={{
            paddingTop: padding + hp(1),
            paddingBottom: insets?.bottom || wp(4),
          }}
          onScroll={Animated.event(
            [
              {
                nativeEvent: {
                  contentOffset: {
                    y: scrolling,
                  },
                },
              },
            ],
            {
              useNativeDriver: true,
              listener: (event) => {
                const offsetY = event.nativeEvent.contentOffset.y;
                if (offsetY >= 90) {
                  setNumOfLines(1);
                } else {
                  setNumOfLines(5);
                }
              },
            }
          )}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
        >
          <InformationCard
            editTestId="confirmation-edit-btn-patient"
            accessibilityLabel="confirmation-edit-btn-patient"
            showEdit
            onPressEdit={() => setEditPatientDetails(true)}
            title="Patient Information"
            data={patientInfo}
          />

          <InformationCard
            editTestId="confirmation-edit-btn-contact"
            accessibilityLabel="confirmation-edit-btn-contact"
            showEdit
            onPressEdit={() => setEditContactDetails(true)}
            title="Contact Information"
            data={contactInfo}
          >
            <Text style={styles.noteTxt}>
              We will call the person below once we receive a confirmation from
              the doctor.
            </Text>
          </InformationCard>

          <InformationCard
            editTestId="confirmation-edit-btn-service"
            accessibilityLabel="confirmation-edit-btn-service"
            title="Booking Details"
            data={BookingDetails}
          />

          <MedicalSymptomDetails
            showEdit
            title={"Medical Symptoms (optional)"}
            message={formData?.symptom}
            onPressEdit={() => setOpenMedicalSymptomEdit(true)}
            docs={formData?.files}
          />

          <View style={{ paddingHorizontal: wp(4) }}>
            {/* <View style={styles.paddingTop}>
              <TextWithValue
                title={"Total"}
                value={formData?.doctor?.consultation_charge || 0}
                titleStyle={styles.titleText}
                valueStyle={styles.valueText}
              />
            </View>
            <View style={styles.styleLine} /> */}
            <View style={styles.paddingTop}>
              <CheckBox
                checked={isChecked}
                onClick={handleCheckPress}
                embedStyle={{}}
                testID="internationalDoctorConfirmation-agreement-checkbox"
                accessibilityLabel="internationalDoctorConfirmation-agreement-checkbox"
              >
                <Text style={[styles.normalText]}>
                  I have read and agreed to the&nbsp;
                  <PopupTandC type="tnc" />
                  &nbsp;and&nbsp;
                  <PopupTandC type="privacy" />
                  &nbsp;of MetLife services.
                </Text>
              </CheckBox>
            </View>

            <Button
              testID="internationalDoctorConfirmation-payment-btn"
              accessibilityLabel="internationalDoctorConfirmation-payment-btn"
              onPress={handleSubmitPress}
              style={styles.styleBtn}
              text="Submit"
            />
          </View>
        </Animated.ScrollView>

        <AnimationScrollHeader
          handleImageHeight={(i) => {
            setPadding(i);
          }}
          scrolling={scrolling}
          numberOfLines={numOfLines}
          showBackBtn={true}
          showCloseBtn={true}
          backHandler={() => navigation.goBack(null)}
          headerType="medium"
          subTitle="Confirm your details"
          isProgressBar={true}
          initial={6}
          final={6}
          exitHandler={handleExitPress}
        />

        <EditInformationModal
          isPatientInfo
          title="Patient Information"
          showModal={editPatientDetails}
          clickHandler={() => setEditPatientDetails(false)}
          defaultValues={{
            patientName: formData?.patientName || "",
            patientNumber: formData?.patientNumber || "",
            contactEmail: formData?.contactEmail || "",
          }}
          onSaveButtonPress={handleSavePress}
        />

        <EditInformationModal
          title="Contact Information"
          isContactInfo
          showModal={editContactDetails}
          clickHandler={() => setEditContactDetails(false)}
          defaultValues={{
            contactName: formData?.contactName || "",
            contactNumber: formData?.contactNumber || "",
            contactEmail1: formData?.contactEmail1 || "",
          }}
          hasContactEmail
          onSaveButtonPress={handleSavePress}
        />

        <EditMedicalSymptomsModal
          showCross={formData?.files?.toString() == initialData?.toString()}
          loading={loadingForDeleteFiles}
          showModal={openMedicalSymptomEdit}
          inputValue={formData?.symptom}
          clickHandler={() => setOpenMedicalSymptomEdit(false)}
          onSavePress={handleSaveSymptomPress}
          hasUpload
          docs={formData?.files}
          onUpdateDocFiles={handleUploadDocumentPress}
          handleDeleteFilePress={handleDeleteFilePress}
        />
      </View>
    </>
  );
};

export default InternationalDoctorConfirmation;
