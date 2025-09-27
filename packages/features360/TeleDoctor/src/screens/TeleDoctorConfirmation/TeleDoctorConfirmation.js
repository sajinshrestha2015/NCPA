import React, { useState, useContext, useEffect, useRef } from "react";
import { ScrollView, View, Text, FlatList, Animated } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Toast from "react-native-toast-message";
import moment from "moment";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import base64 from "react-native-base64";
import Config from "react-native-config";
import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { InformationCard } from "@metlife-one/informationcard";
import { MedicalSymptomDetails } from "@metlife-one/medicalsymptomdetails";
import { EditInformationModal } from "@metlife-one/editinformationmodal";
import { EditMedicalSymptomsModal } from "@metlife-one/editmedicalsymptomsmodal";
import { CheckBox } from "@metlife-one/checkbox";
import { TextWithValue } from "@metlife-one/textwithvalue";
import { SelectPaymentMethod } from "@metlife-one/selectpaymentmethod";
import { Button } from "@metlife-one/button";
import { AllActions } from "@metlife-apac/react-context-actions";
import * as assets from "@metlife-one/assets";
import { InfoCard } from "@metlife-one/infocard";
import { PopupTandC } from "@metlife-one/termsandcondition";
import { Loader } from "@metlife-one/loader";
import { Modal } from "@metlife-one/modal";
import { Context } from "../../options/context";
import { myTypes } from "../../options/adaptor";
import styles from "./TeleDoctorConfirmation.styles";
import { Esewa, Khalti, Visa } from "../../../assets";
import { useAuth } from "@metlife-apac/react-hooks";
import { endTime } from "@metlife-one/adobeanalytics/src/analytics";
import { CONTENT_TYPE, createRequestTypes } from "@metlife-apac/react-api";
import { isEmpty } from "lodash";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
const contactCode = "+977";

const TeleDoctorConfirmation = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const scrolling = useRef(new Animated.Value(0)).current;

  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(1);
  const [isChecked, setIsChecked] = useState(false);
  const [editPatientDetails, setEditPatientDetails] = useState(false);
  const [editContactDetails, setEditContactDetails] = useState(false);
  const [openMedicalSymptomEdit, setOpenMedicalSymptomEdit] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  const [transactionId, setTransactionId] = useState("");
  const [redirectUrl, setRedirectUrl] = useState("");

  const [loading, setLoading] = useState(false);
  const [loadingForDeleteFiles, setLoadingForDeleteFiles] = useState(false);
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
        endPoint: "/tele-doctor/delete-documents",
        types: createRequestTypes("DELETE_TELE"),
        onSuccess: (res) => {
          setLoadingForDeleteFiles(false);

          setTeleDoctorFormData({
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
  const handleUpdateDocFiles = async (files) => {
    __DEV__ && console.warn("files", files);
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
            endPoint: "/tele-doctor/upload-documents",
            types: createRequestTypes("UPLOAD_TELE"),
            onSuccess: (res) => {
              setTeleDoctorFormData({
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

              setLoadingForDeleteFiles(false);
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
      // __DEV__ && console.log(onsole.log(onsole.log("something worng", e);
    }
  };
  const { setTeleDoctorFormData, saveTeleDoctorData } = useContext(Context);

  const actions = useDispatch();

  const store = useSelector((state) => {
    return { teleDoctor: state.teleDoctor };
  });

  const { formData } = store?.teleDoctor || {};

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
      title: "Email",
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
  ];

  const consultationInfo = [
    {
      title: "Medical Concern",
      value: formData?.medicalConcern?.name || "",
    },
    {
      title: "Doctor",
      value: formData?.doctor?.name || "",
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

  const paymentMethods = [
    {
      methods: "Pay with following payment options",
      slug: "khalti",
      title: "Khalti",
      icon: Khalti,
    },
    {
      methods: "eSewa Wallet",
      slug: "eSewa",
      title: "eSewa",
      icon: Esewa,
    },
    {
      methods: "Card",
      slug: "visa-master",
      title: "Card",
      icon: Visa,
    },
  ];

  useEffect(() => {
    if (route?.params?.screen) {
      setShowPayment(true);

      setTimeout(() => {
        Toast.show({
          type: "error",
          visibilityTime: 8000,
          text1: "Payment failed. Please try again.",
        });
      }, 300);
    }
  }, [route]);

  const handleExitPress = () => {
    endTime();
    navigation.navigate("BottomNavigator", {
      screen: "360Health",
    });
  };

  const handleCheckPress = () => {
    setIsChecked(!isChecked);
  };

  const handleSavePress = (values) => {
    let newData = {};
    if (formData?.samePatientInfo) {
      newData.contactName = values?.patientName || "";
      newData.contactNumber = values?.patientNumber || "";
      newData.samePatientInfo = true;
    }

    if (editPatientDetails) {
      setEditPatientDetails(false);

      setTeleDoctorFormData({
        ...formData,
        patientName: values?.patientName || "",
        patientNumber: values?.patientNumber || "",
        contactEmail: values?.contactEmail?.trim() || "",
        ...newData,
      });

      Toast.show({
        type: "success",
        text1: "The patient information has been updated.",
      });
    } else {
      setEditContactDetails(false);

      setTeleDoctorFormData({
        ...formData,
        contactName: values?.contactName || "",
        contactNumber: values?.contactNumber || "",
        samePatientInfo: false,
      });

      Toast.show({
        type: "success",
        text1: "The contact information has been updated.",
      });
    }
  };
  //156-158,192-198,219,228-289,355-469
  const handleSaveSymptomPress = (text) => {
    setOpenMedicalSymptomEdit(false);

    setTimeout(() => {
      setTeleDoctorFormData({
        ...formData,
        symptom: text,
      });

      Toast.show({
        type: "success",
        text1: "Medical symptoms have been updated.",
      });
    }, 450);
  };
  const { profile } = useAuth();

  const handleProceedPaymentPress = () => {
    const data = {
      eventType: "interactions", //views
      currentPage: "confirm details/tele doc/np one",
      previousPage: "consultation date time/tele doc/np one",
      profile: profile,
      formName: "Tele Doctor Form",
      cta: "Proceed to Payment",
      type: "other",
    };
    xdmEdgeSendEvent(data);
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

      saveTeleDoctorData(payload, {
        onSuccess: (res) => {
          setLoading(false);
          setShowPayment(true);
          const data1 = {
            eventType: "views", //views
            currentPage: "payment methods/tele doc/np one",
            previousPage: "confirm details/tele doc/np one",
            profile: profile,
            formName: "Tele Doctor Form",
          };
          xdmEdgeSendEvent(data1);
          setTransactionId(res?.data?.data?.order_id || "");
          setRedirectUrl(res?.data?.data?.redirect_url || "");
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

  const handleNextPress = () => {
    const data = {
      eventType: "interactions", //views
      currentPage: "payment methods/tele doc/np one",
      previousPage: "confirm details/tele doc/np one",
      profile: profile,
      formName: "Tele Doctor Form",
      cta: "Next",
      type: "other",
    };
    xdmEdgeSendEvent(data);
    let errors = {
      selectedPaymentMethod: selectedPaymentMethod == null,
    };
    if (Object.values(errors).includes(true)) {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1: "Please select desired payment method.",
      });
    } else {
      const payload = {
        amount: formData?.doctor?.consultation_charge || 20,
        order_id: transactionId,
        service_identifier: "teleDoctor",
        service_identifier_code: "TDS",
        currency: "NPR",
        payment_gateway: selectedPaymentMethod?.slug || "",
        // redirect_url: "https://www.metlife.com.np/success",
        redirect_url: redirectUrl,
        key: "aggregator",
        token: base64.encode("AGG0001"),
      };
      setLoading(true);

      AllActions(actions, {
        payload,
        options: {
          baseUrl: "https://api.checkout.com.np/api",
          method: "post",
          endPoint: "/payment",
          types: myTypes.GET_PAYMENT_LINK_FROM_TRANSACTION_ID,
          onSuccess: (res) => {
            setLoading(false);

            setShowPayment(false);
            navigation.navigate("TeleDoctorPaymentGateway", {
              ...selectedPaymentMethod,
              ...res?.data,
            });
          },
          onFailure: (err) => {
            setLoading(false);

            Toast.show({
              type: "error",
              visibilityTime: 8000,
              text1: "Failed to proceed payment.",
            });
          },
        },
      });
    }
  };
  const [initialData, setInitialData] = useState([]);
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "confirm details/tele doc/np one",
      previousPage: "consultation date time/tele doc/np one",
      profile: profile,
      formName: "Tele Doctor Form",
    };
    xdmEdgeSendEvent(data);
    //for modal on edit files cross button check
    setInitialData(formData?.files);
  }, []);
  return (
    <>
      {loading && <Loader type="Preloader" />}

      <View style={styles.mainContainer}>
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
          final={7}
          exitHandler={handleExitPress}
        />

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
            onPressEdit={() => {
              const data = {
                eventType: "interactions", //views
                currentPage: "confirm details/tele doc/np one",
                previousPage: "consultation date time/tele doc/np one",
                profile: profile,
                formName: "Tele Doctor Form",
                cta: "patientinfo:Edit",
                type: "other",
              };
              xdmEdgeSendEvent(data);
              setEditPatientDetails(true);
              const data1 = {
                eventType: "views", //views
                currentPage:
                  "edit patient information/confirm details/tele doc/np one",
                previousPage: "confirm details/tele doc/np one",
                profile: profile,
                formName: "Tele Doctor Form",
              };
              xdmEdgeSendEvent(data1);
            }}
            title="Patient Information"
            data={patientInfo}
          />

          <InformationCard
            editTestId="confirmation-edit-btn-contact"
            accessibilityLabel="confirmation-edit-btn-contact"
            showEdit
            onPressEdit={() => {
              const data = {
                eventType: "interactions", //views
                currentPage: "confirm details/tele doc/np one",
                previousPage: "consultation date time/tele doc/np one",
                profile: profile,
                formName: "Tele Doctor Form",
                cta: "contactinfo:Edit",
                type: "other",
              };
              xdmEdgeSendEvent(data);
              setEditContactDetails(true);
              const data1 = {
                eventType: "views", //views
                currentPage:
                  "edit contact information/confirm details/tele doc/np one",
                previousPage: "confirm details/tele doc/np one",
                profile: profile,
                formName: "Tele Doctor Form",
              };
              xdmEdgeSendEvent(data1);
            }}
            title="Contact Information"
            data={contactInfo}
          >
            <Text
              style={[assets.fontStyles.body, { color: assets.darkestgray }]}
            >
              The doctor’s office will call to confirm your appointment within
              <Text style={{ fontFamily: assets.fontFamily.NotoSans.Bold }}>
                {" "}
                2 business days
              </Text>
              .
            </Text>
          </InformationCard>

          <InformationCard
            editTestId="confirmation-edit-btn-consultation"
            accessibilityLabel="confirmation-edit-btn-consultation"
            title="Consultation Details"
            data={consultationInfo}
          />

          <MedicalSymptomDetails
            showEdit
            title={"Medical Symptoms (optional)"}
            message={formData?.symptom || ""}
            onPressEdit={() => {
              const data = {
                eventType: "interactions", //views
                currentPage: "confirm details/tele doc/np one",
                previousPage: "consultation date time/tele doc/np one",
                profile: profile,
                formName: "Tele Doctor Form",
                type: "others",
                cta: "medicalsymptoms:Edit",
              };
              xdmEdgeSendEvent(data);
              setOpenMedicalSymptomEdit(true);
              const data1 = {
                eventType: "views", //views
                currentPage:
                  "medical symptoms information/confirm details/tele doc/np one",
                previousPage: "confirm details/tele doc/np one",
                profile: profile,
                formName: "Tele Doctor Form",
              };
              xdmEdgeSendEvent(data1);
            }}
            docs={formData?.files}
          />

          <View style={{ paddingHorizontal: wp(4) }}>
            <View style={styles.paddingTop}>
              <TextWithValue
                title={"Total"}
                value={formData?.doctor?.consultation_charge || 0}
                titleStyle={styles.total}
                valueStyle={styles.fee}
              />
            </View>

            <View style={styles.marginTop} />

            <View style={styles.paddingTop}>
              <CheckBox
                testID="teleDoctorConfirmation-agreement-checkbox"
                accessibilityLabel="teleDoctorConfirmation-agreement-checkbox"
                checked={isChecked}
                onClick={handleCheckPress}
                embedStyle={{}}
              >
                <Text style={[styles.normalText]}>
                  I have read and agreed to the&nbsp;
                  <PopupTandC
                    onPress={() => {
                      const data = {
                        eventType: "views", //views
                        currentPage:
                          "terms and conditions/confirm your details/tele doc/np one",
                        previousPage: "confirm your details/tele doc/np one",
                        profile: profile,
                        formName: "Tele Doctor Form",
                      };
                      xdmEdgeSendEvent(data);
                    }}
                    type="tnc"
                  />
                  &nbsp;and{" "}
                  <PopupTandC
                    onPress={() => {
                      const data = {
                        eventType: "views", //views
                        currentPage:
                          "privacy policy/confirm your details/tele doc/np one",
                        previousPage: "confirm your details/tele doc/np one",
                        profile: profile,
                        formName: "Tele Doctor Form",
                      };
                      xdmEdgeSendEvent(data);
                    }}
                    type="privacy"
                  />
                  &nbsp;of MetLife services.
                </Text>
              </CheckBox>
            </View>

            <View style={styles.paddingTop}>
              <Button
                testID="teleDoctorConfirmation-payment-btn"
                accessibilityLabel="teleDoctorConfirmation-payment-btn"
                text="Proceed To Payment"
                onPress={handleProceedPaymentPress}
              />
            </View>
          </View>
        </Animated.ScrollView>

        <EditInformationModal
          isPatientInfo
          showModal={editPatientDetails}
          clickHandler={() => setEditPatientDetails(false)}
          defaultValues={{
            patientName: formData?.patientName || "",
            patientNumber: formData?.patientNumber,
            contactEmail: formData?.contactEmail || "",
            addressLine1: formData?.addressLine1 || "",
            addressLine2: formData?.addressLine2 || "",
          }}
          onSaveButtonPress={(values) => {
            const data = {
              eventType: "interactions", //views
              currentPage:
                "edit patient information/confirm your details/tele doc/np one",
              previousPage: "confirm details/tele doc/np one",
              profile: profile,
              formName: "Tele Doctor Form",
              cta: "patientinfo:Save",
              type: "other",
            };
            xdmEdgeSendEvent(data);

            handleSavePress(values);
          }}
        />

        <EditInformationModal
          title="Contact Information"
          isContactInfo
          showModal={editContactDetails}
          clickHandler={() => setEditContactDetails(false)}
          defaultValues={{
            contactName: formData?.contactName || "",
            contactNumber: formData?.contactNumber,
          }}
          onSaveButtonPress={(values) => {
            const data = {
              eventType: "interactions", //views
              currentPage:
                "edit contact information/confirm your details/tele doc/np one",
              previousPage: "confirm details/tele doc/np one",
              profile: profile,
              formName: "Tele Doctor Form",
              cta: "contactinfo:Save",
              type: "other",
            };
            xdmEdgeSendEvent(data);

            handleSavePress(values);
          }}
        />

        <EditMedicalSymptomsModal
          onClickClearAll={() => {
            const data = {
              eventType: "interactions", //views
              currentPage:
                "medical symptoms information/confirm your details/tele doc/np one",
              previousPage: "confirm details/tele doc/np one",
              profile: profile,
              formName: "Tele Doctor Form",
              cta: "Clear all",
              type: "other",
            };
            xdmEdgeSendEvent(data);
          }}
          showModal={openMedicalSymptomEdit}
          inputValue={formData?.symptom || ""}
          clickHandler={() => setOpenMedicalSymptomEdit(false)}
          onSavePress={(sym) => {
            const data = {
              eventType: "interactions", //views
              currentPage:
                "medical symptoms information/confirm your details/tele doc/np one",
              previousPage: "confirm details/tele doc/np one",
              profile: profile,
              formName: "Tele Doctor Form",
              cta: "Save",
              type: "other",
            };
            xdmEdgeSendEvent(data);

            handleSaveSymptomPress(sym);
          }}
          showCross={formData?.files?.toString() == initialData?.toString()}
          loading={loadingForDeleteFiles}
          hasUpload
          docs={formData?.files}
          onUpdateDocFiles={handleUpdateDocFiles}
          handleDeleteFilePress={handleDeleteFilePress}
        />

        <Modal
          isVisible={showPayment}
          onPressClose={() => setShowPayment(false)}
          onPressBackdrop={() => setShowPayment(false)}
          customContainerStyle={{
            height: hp(100),
            paddingBottom: wp(6),
          }}
          title={"Payment Methods"}
        >
          <View style={{ height: hp(73) }}>
            <ScrollView>
              <View style={styles.container1}>
                <Text style={styles.titleTxt}>
                  Select your preferred payment method and click next to
                  proceed.
                </Text>
                <View style={styles.wrap}>
                  <FlatList
                    ListHeaderComponent={() => (
                      <InfoCard>
                        <Text
                          style={[
                            assets?.fontStyles?.secondary,
                            { color: assets?.textDarkColor, lineHeight: 19 },
                          ]}
                        >
                          All online payments will be redirected to Checkout
                          Nepal page.
                        </Text>
                      </InfoCard>
                    )}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: hp(2) }}
                    data={paymentMethods}
                    keyExtractor={(_, index) => index.toString()}
                    renderItem={({ item }) => (
                      <SelectPaymentMethod
                        PayMethod={item.methods}
                        icon={item.icon}
                        slug={item.slug}
                        selected={item.slug === selectedPaymentMethod?.slug}
                        subTitle={item.subtitle}
                        onSelectRadio={(v) => {
                          if (v) {
                            if (item.slug == "visa-master") {
                              Toast.show({
                                type: "success",
                                text1:
                                  "Kindly ensure your card is activated for online transactions",
                              });
                            } else if (item.slug == "cod") {
                            } else {
                            }
                          }
                          setSelectedPaymentMethod(item);
                        }}
                      />
                    )}
                  />
                </View>
              </View>
            </ScrollView>
          </View>

          <View style={styles.btnWrap}>
            <Button
              loading={loading}
              disabled={loading}
              text="Next"
              onPress={handleNextPress}
            />
          </View>
        </Modal>
      </View>
    </>
  );
};

export default TeleDoctorConfirmation;
