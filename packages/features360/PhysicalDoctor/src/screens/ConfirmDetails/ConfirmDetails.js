import React, { useState, useContext, useEffect, useRef } from "react";
import { Text, View, ScrollView, FlatList, Animated } from "react-native";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import Toast from "react-native-toast-message";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useSelector, useDispatch } from "react-redux";
import moment from "moment";
import base64 from "react-native-base64";
import Config from "react-native-config";
import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { InfoCard } from "@metlife-one/infocard";
import { InformationCard } from "@metlife-one/informationcard";
import { MedicalSymptomDetails } from "@metlife-one/medicalsymptomdetails";
import { EditInformationModal } from "@metlife-one/editinformationmodal";
import { EditMedicalSymptomsModal } from "@metlife-one/editmedicalsymptomsmodal";
import { CheckBox } from "@metlife-one/checkbox";
import * as assets from "@metlife-one/assets";
import { TextWithValue } from "@metlife-one/textwithvalue";
import { Button } from "@metlife-one/button";
import { SelectPaymentMethod } from "@metlife-one/selectpaymentmethod";
import { AllActions } from "@metlife-apac/react-context-actions";
import { PopupTandC } from "@metlife-one/termsandcondition";
import { Loader } from "@metlife-one/loader";
import { Modal } from "@metlife-one/modal";
import { Esewa, Khalti, Visa } from "../../../assets";
import { Context } from "../../options/context";
import { myTypes } from "../../options/adaptor";
import styles from "./ConfirmDetailsStyles";
import { CONTENT_TYPE, createRequestTypes } from "@metlife-apac/react-api";
import { isEmpty } from "lodash";
import { useAuth } from "@metlife-apac/react-hooks";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
const contactCode = "+977";

const ConfirmDetails = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const scrolling = useRef(new Animated.Value(0)).current;
  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(1);

  const [editPatientDetails, setEditPatientDetails] = useState(false);
  const [editContactDetails, setEditContactDetails] = useState(false);
  const [openMedicalSymptomEdit, setOpenMedicalSymptomEdit] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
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
        endPoint: "/physical-doctor/delete-documents",
        types: createRequestTypes("DELETE_PHYSICAL"),
        onSuccess: (res) => {
          setLoadingForDeleteFiles(false);

          setPhysicalDoctorFormData({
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
            endPoint: "/physical-doctor/upload-documents",
            types: createRequestTypes("UPLOAD_PHYSICAL"),
            onSuccess: (res) => {
              setPhysicalDoctorFormData({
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
    } catch (e) {}
  };
  const store = useSelector((state) => {
    return { physicalDoctor: state.physicalDoctor };
  });

  const { formData } = store?.physicalDoctor || {};

  const { setPhysicalDoctorFormData, savePhysicalDoctorData } =
    useContext(Context);

  const actions = useDispatch();

  const clickHandler = () => setIsChecked(!isChecked);

  const PatientDetails = [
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

  const ContactInfo = [
    {
      title: "Name",
      value: formData?.contactName || "",
    },
    {
      title: "Contact Number",
      value: `${contactCode} ${formData?.contactNumber || ""}`,
    },
  ];

  const ConsultationDetails = [
    {
      title: "Medical Concern / Specialty",
      value: formData?.medicalConcern?.name || "",
    },
    {
      title: "Hospital",
      value: formData?.medicalInstitution?.name || "",
    },
    {
      title: "Selected doctor",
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

  const handleSavePress = (values) => {
    let newData = {};
    if (formData?.samePatientInfo) {
      newData.contactName = values?.patientName || "";
      newData.contactNumber = values?.patientNumber || "";
      newData.samePatientInfo = true;
    }

    if (editPatientDetails) {
      setPhysicalDoctorFormData({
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
      setPhysicalDoctorFormData({
        ...formData,
        contactName: values?.contactName || "",
        contactNumber: values?.contactNumber || "",
        samePatientInfo: false,
      });
      setEditContactDetails(false);

      Toast.show({
        type: "success",
        text1: "The contact information has been updated.",
      });
    }
  };

  const handleSaveSymptomPress = (text) => {
    setOpenMedicalSymptomEdit(false);

    setTimeout(() => {
      setPhysicalDoctorFormData({
        ...formData,
        symptom: text,
      });

      Toast.show({
        type: "success",
        text1: "Medical symptoms have been updated.",
      });
    }, 450);
  };

  const handleProceedToPaymentPress = () => {
    const data = {
      eventType: "interactions", //views
      currentPage: "confirm your details/visit a doctor/np one",
      previousPage: "consultation date time/visit a doctor/np one",
      profile: profile,
      formName: "Vist a doctor form",
      cta: "Proceed to payment",
      type: "other",
    };
    xdmEdgeSendEvent(data);
    if (!isChecked) {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1:
          "Please agree to the Terms and Conditions and Privacy Statement.",
      });
    } else {
      let payload = {
        doctor: formData?.doctor?.slug || "",
        symptom: formData?.symptom || "",
        preferredDate: formData?.preferredDate || "",
        patientName: formData?.patientName || "",
        patientNumber: formData?.patientNumber || "",
        contactEmail: formData?.contactEmail || "",
        contactName: formData?.contactName || "",
        contactNumber: formData?.contactNumber || "",
        samePatientInfo: formData?.samePatientInfo || false,
        total: formData?.doctor?.consultation_charge || 0,
        fee: formData?.doctor?.consultation_charge || 0,
        tnc: true,
        medicalInstitutionSlug: formData?.medicalInstitution?.slug || "",
        patientType: formData?.patientType || "",
        consultationTime: formData?.consultationTime || "",
        files: formData?.files,
      };

      const d = {};

      if (formData?.medicalConcern?.testType !== "") {
        payload[formData?.medicalConcern?.testType] =
          formData?.medicalConcern?.slug || "";
      }

      setLoading(true);
      savePhysicalDoctorData(payload, {
        onSuccess: (res) => {
          setLoading(false);
          setShowPayment(true);
          const data1 = {
            eventType: "views", //views
            currentPage: "payment methods/visit a doctor/np one",
            previousPage: "confirm your details/visit a doctor/np one",
            profile: profile,
            // formName: "Vist a doctor form",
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
          //   text1:
          //     err?.response?.data?.errDesc ||
          //     "Oops! Failed to proceed further. Please try again.",
          // });
        },
      });
    }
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

  const handleNextPress = () => {
    const data = {
      eventType: "interactions", //views
      currentPage: "payment methods/visit a doctor/np one",
      previousPage: "confirm your details/visit a doctor/np one",
      profile: profile,
      // formName: "Vist a doctor form",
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
        text1: "Please select a desired payment method.",
      });
    } else {
      let payload = {
        order_id: transactionId,
        amount:
          store?.physicalDoctor?.formData?.doctor?.consultation_charge || 0,
        service_identifier: "physicaldoctor",
        service_identifier_code: "PDS",
        currency: "NPR",
        payment_gateway: selectedPaymentMethod.slug,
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
            navigation.navigate("PaymentMethod", {
              ...selectedPaymentMethod,
              ...res?.data,
            });
          },
          onFailure: (err) => {
            // __DEV__ && console.log(onsole.log("Err -- ", err);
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
  const { profile, isLoggedIn } = useAuth();
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "confirm your details/visit a doctor/np one",
      previousPage: "consultation date time/visit a doctor/np one",
      profile: profile,
      formName: "Vist a doctor form",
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
          initial={7}
          final={8}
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
                currentPage: "confirm your details/visit a doctor/np one",
                previousPage: "consultation date time/visit a doctor/np one",
                profile: profile,
                formName: "Vist a doctor form",
                cta: "patientinfo:Edit",
                type: "other",
              };
              xdmEdgeSendEvent(data);
              setEditPatientDetails(true);
              const data1 = {
                eventType: "views", //views
                currentPage:
                  "edit patient information/confirm your details/visit a doctor/np one",
                previousPage: "confirm your details/visit a doctor/np one",
                profile: profile,
                formName: "Vist a doctor form",
              };
              xdmEdgeSendEvent(data1);
            }}
            title="Patient Information"
            data={PatientDetails}
          />

          <InformationCard
            editTestId="confirmation-edit-btn-contact"
            accessibilityLabel="confirmation-edit-btn-contact"
            showEdit
            onPressEdit={() => {
              const data = {
                eventType: "interactions", //views
                currentPage: "confirm your details/visit a doctor/np one",
                previousPage: "consultation date time/visit a doctor/np one",
                profile: profile,
                formName: "Vist a doctor form",
                cta: "contactinfo:Edit",
                type: "other",
              };
              xdmEdgeSendEvent(data);
              setEditContactDetails(true);
              const data1 = {
                eventType: "views", //views
                currentPage:
                  "edit contact information/confirm your details/visit a doctor/np one",
                previousPage: "confirm your details/visit a doctor/np one",
                profile: profile,
                formName: "Vist a doctor form",
              };
              xdmEdgeSendEvent(data1);
            }}
            title="Contact Information"
            data={ContactInfo}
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
            editTestId="confirmation-edit-btn-service"
            accessibilityLabel="confirmation-edit-btn-service"
            title="Consultation Details"
            data={ConsultationDetails}
          />

          <MedicalSymptomDetails
            showEdit
            title={"Medical Symptoms (optional)"}
            message={formData?.symptom}
            onPressEdit={() => {
              const data = {
                eventType: "interactions", //views
                currentPage: "confirm your details/visit a doctor/np one",
                previousPage: "consultation date time/visit a doctor/np one",
                profile: profile,
                formName: "Vist a doctor form",
                type: "others",
                cta: "medicalsymptoms:Edit",
              };
              xdmEdgeSendEvent(data);
              setOpenMedicalSymptomEdit(true);
              const data1 = {
                eventType: "views", //views
                currentPage:
                  "medical symptoms information/confirm your details/visit a doctor/np one",
                previousPage: "confirm your details/visit a doctor/np one",
                profile: profile,
                formName: "Vist a doctor form",
              };
              xdmEdgeSendEvent(data1);
            }}
            docs={formData?.files}
          />

          <View style={styles.padding}>
            <View style={styles.paddingTop}>
              <TextWithValue
                title={"Total"}
                value={formData?.doctor?.consultation_charge}
                titleStyle={styles.total}
                valueStyle={styles.fee}
              />
            </View>

            <View style={styles.marginTop} />

            <View style={styles.paddingTop}>
              <CheckBox
                checked={isChecked}
                onClick={clickHandler}
                embedStyle={{}}
              >
                <Text style={[styles.normalText]}>
                  I have read and agreed to the&nbsp;
                  <PopupTandC
                    onPress={() => {
                      const data = {
                        eventType: "views", //views
                        currentPage:
                          "terms and conditions/confirm your details/visit a doctor/np one",
                        previousPage:
                          "confirm your details/visit a doctor/np one",
                        profile: profile,
                        formName: "Vist a doctor form",
                      };
                      xdmEdgeSendEvent(data);
                    }}
                    type="tnc"
                  />
                  &nbsp;and&nbsp;
                  <PopupTandC
                    onPress={() => {
                      const data = {
                        eventType: "views", //views
                        currentPage:
                          "privacy policy/confirm your details/visit a doctor/np one",
                        previousPage:
                          "confirm your details/visit a doctor/np one",
                        profile: profile,
                        formName: "Vist a doctor form",
                      };
                      xdmEdgeSendEvent(data);
                    }}
                    type="privacy"
                  />
                  &nbsp;of MetLife services.
                </Text>
              </CheckBox>
            </View>

            <Button
              onPress={handleProceedToPaymentPress}
              style={styles.styleBtn}
              text="Proceed To Payment"
            />
          </View>
        </Animated.ScrollView>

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
          onSaveButtonPress={(values) => {
            const data = {
              eventType: "interactions", //views
              currentPage:
                "edit patient information/confirm your details/visit a doctor/np one",
              previousPage: "confirm your details/visit a doctor/np one",
              profile: profile,
              formName: "Vist a doctor form",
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
            contactNumber: formData?.contactNumber || "",
          }}
          onSaveButtonPress={(values) => {
            const data = {
              eventType: "interactions", //views
              currentPage:
                "edit contact information/confirm your details/visit a doctor/np one",
              previousPage: "confirm your details/visit a doctor/np one",
              profile: profile,
              formName: "Vist a doctor form",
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
                "medical symptoms information/confirm your details/visit a doctor/np one",
              previousPage: "confirm your details/visit a doctor/np one",
              profile: profile,
              formName: "Vist a doctor form",
              cta: "Clear all",
              type: "other",
            };
            xdmEdgeSendEvent(data);
          }}
          showModal={openMedicalSymptomEdit}
          inputValue={formData?.symptom}
          clickHandler={() => setOpenMedicalSymptomEdit(false)}
          onSavePress={(sym) => {
            const data = {
              eventType: "interactions", //views
              currentPage:
                "medical symptoms information/confirm your details/visit a doctor/np one",
              previousPage: "confirm your details/visit a doctor/np one",
              profile: profile,
              formName: "Vist a doctor form",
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

export default ConfirmDetails;
