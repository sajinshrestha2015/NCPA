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

import { InfoCard } from "@metlife-one/infocard";
import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { InformationCard } from "@metlife-one/informationcard";
import { EditInformationModal } from "@metlife-one/editinformationmodal";
import { CheckBox } from "@metlife-one/checkbox";
import { TextWithValue } from "@metlife-one/textwithvalue";
import { SelectPaymentMethod } from "@metlife-one/selectpaymentmethod";
import { Button } from "@metlife-one/button";
import { AllActions } from "@metlife-apac/react-context-actions";
import * as assets from "@metlife-one/assets";
import base64 from "react-native-base64";
import {
  capitalizeFirstLetterInWords,
  xdmEdgeSendEvent,
} from "@metlife-one/helper";
import { PopupTandC } from "@metlife-one/termsandcondition";
import { Loader } from "@metlife-one/loader";
import { Modal } from "@metlife-one/modal";
import { Context } from "../../options/context";
import { myTypes } from "../../options/adaptor";
import styles from "./HomeTestingConfirmation.styles";
import {
  Visa,
  Connectips,
  Esewa,
  Khalti,
  Fonepay,
  Moneyrs,
} from "../../../assets";
import { isArray, isEmpty } from "lodash";
import Config from "react-native-config";
import { useAuth } from "@metlife-apac/react-hooks";
const contactCode = "+977";

const HomeTestingConfirmation = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();

  const scrolling = useRef(new Animated.Value(0)).current;

  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(1);
  const [isChecked, setIsChecked] = useState(false);
  const [editPatientDetails, setEditPatientDetails] = useState(false);
  const [editContactDetails, setEditContactDetails] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  const [transactionId, setTransactionId] = useState("");
  const [redirectUrl, setRedirectUrl] = useState("");

  const [loading, setLoading] = useState(false);
  const handleContinueBtn = () => {
    navigation.navigate("PatientInformation");
  };

  const { setHomeTestingFormData, savePatientInformation } =
    useContext(Context);
  const actions = useDispatch();

  const store = useSelector((state) => {
    return { homeTesting: state.homeTesting };
  });

  const { formData } = store?.homeTesting;
  const medicalTestSlug = Array.isArray(formData?.medicalTestSlug)
    ? formData.medicalTestSlug.map((test) => test?.name || "")
    : [];

  const medicalInstitutionSlug = Array.isArray(formData?.medicalInstitutionSlug)
    ? formData.medicalInstitutionSlug.map((hospital) => hospital?.name || "")
    : [];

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
    {
      title: "Delivery Address",
      value: `${formData?.addressLine1 || ""}, ${
        formData?.addressLine2 ? `${formData?.addressLine2}, ` : ""
      }${capitalizeFirstLetterInWords(formData?.region || "")}`,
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

  const serviceInfo = [
    {
      title: "Medical Test(s)",
      value: `${medicalTestSlug?.join(", ")}`,
    },
    {
      title: "From",
      value: `${medicalInstitutionSlug?.join(", ")}`,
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
    {
      methods: "Cash on Delivery",
      slug: "cod",
      title: "COD",
      icon: Moneyrs,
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
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "confirm your details/home medical test/np one",
      previousPage:
        "appointment confirmation/select date and time/home medical test/np one",
      profile: profile,
      // formName: "Home Testing Form",
    };
    xdmEdgeSendEvent(data);
    //for modal on edit files cross button check
    // setInitialData(formData?.files);
  }, []);
  const handleExitPress = () => {
    if (!isLoggedIn) {
      actions({ type: "NUDGE_FLAG_ENABLED", payload: {} });
    }
    navigation.navigate("BottomNavigator", {
      screen: "360Health",
    });
  };

  const handleCheckPress = () => {
    setIsChecked(!isChecked);
  };

  const handleSavePress = (values) => {
    const formData = store?.homeTesting?.formData || {};

    let newData = {};
    if (formData?.samePatientInfo) {
      newData.contactName = values?.patientName || "";
      newData.contactNumber = values?.patientNumber || "";
      newData.samePatientInfo = true;
    }

    if (editPatientDetails) {
      setHomeTestingFormData({
        ...formData,
        patientName: values?.patientName || "",
        patientNumber: values?.patientNumber || "",
        contactEmail: values?.contactEmail?.trim() || "",
        addressLine1: values?.addressLine1 || "",
        addressLine2: values?.addressLine2 || "",
        ...newData,
      });
      setEditPatientDetails(false);

      Toast.show({
        type: "success",
        text1: "The patient information has been updated.",
      });
    } else {
      setHomeTestingFormData({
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
  const { profile, isLoggedIn } = useAuth();

  const handleProceedPaymentPress = () => {
    const data = {
      eventType: "interactions", //views
      currentPage: "confirm your details/home medical test/np one",
      previousPage:
        "appointment confirmation/select date and time/home medical test/np one",
      profile: profile,
      // formName: "Home Testing Form",
      cta: "Proceed to Payment",
      type: "other",
    };
    xdmEdgeSendEvent(data);
    if (isChecked) {
      setLoading(true);
      savePatientInformation(store?.homeTesting?.formData || {}, {
        onSuccess: (res) => {
          // setShowPayment(true);
          // setTransactionId(res?.data?.order_id || "");
          setShowPayment(true);
          const data1 = {
            eventType: "views", //views
            currentPage: "payment methods/home medical test/np one",
            previousPage: "confirm your details/home medical test/np one",
            profile: profile,
            // formName: "Home Testing Form",
          };
          xdmEdgeSendEvent(data1);
          setLoading(false);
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
      currentPage: "payment methods/home medical test/np one",
      previousPage: "confirm your details/home medical test/np one",
      profile: profile,
      // formName: "Home Testing Form",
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
      if (selectedPaymentMethod.slug == "cod") {
        const payload = { order_id: transactionId, mode: "COD" };
        setLoading(true);
        AllActions(actions, {
          payload: {
            ...payload,
            paymentMode: "cod",
            orderId: payload.order_id,
          },
          options: {
            baseUrl: Config.API_URL,
            method: "post",
            endPoint: "/home-testing/order/update-payment-method",
            types: myTypes.GET_PAYMENT_LINK_FROM_TRANSACTION_ID,
            onSuccess: (res) => {
              setLoading(false);
              setShowPayment(false);
              navigation.navigate("HomeTestingPaymentConfirmation", {
                success: false,
              });
            },
            onFailure: (err) => {
              setLoading(false);
              Toast.show({
                type: "error",
                visibilityTime: 8000,
                text1: "Failed to proceed Cash on Delivery.",
              });
            },
          },
        });
      } else {
        const payload = {
          amount: store?.homeTesting?.formData?.total || 0,
          order_id: transactionId,
          service_identifier: "hometesting",
          service_identifier_code: "HTS",
          currency: "NPR",
          payment_gateway: selectedPaymentMethod.slug,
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
              navigation.navigate("HomeTestingPaymentGateway", {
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
    }
  };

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
          initial={5}
          final={6}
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
                currentPage: "confirm your details/home medical test/np one",
                previousPage:
                  "appointment confirmation/select date and time/home medical test/np one",
                profile: profile,
                // formName: "Home Testing Form",
                cta: "patientinfo:Edit",
                type: "other",
              };
              xdmEdgeSendEvent(data);
              setEditPatientDetails(true);
              const data1 = {
                eventType: "views", //views
                currentPage:
                  "edit patient information/confirm your details/home medical test/np one",
                previousPage: "confirm your details/home medical test/np one",
                profile: profile,
                formName: "Home Testing Form",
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
                currentPage: "confirm your details/home medical test/np one",
                previousPage:
                  "appointment confirmation/select date and time/home medical test/np one",
                profile: profile,
                // formName: "Home Testing Form",
                cta: "contactinfo:Edit",
                type: "other",
              };
              xdmEdgeSendEvent(data);
              setEditContactDetails(true);
              const data1 = {
                eventType: "views", //views
                currentPage:
                  "edit contact information/confirm your details/home medical test/np one",
                previousPage: "confirm your details/home medical test/np one",
                profile: profile,
                // formName: "Home Testing Form",
              };
              xdmEdgeSendEvent(data1);
            }}
            title="Contact Information"
            data={contactInfo}
          >
            <Text
              style={[assets.fontStyles.body, { color: assets.textDarkColor }]}
            >
              We will call the person below within
              <Text style={{ fontFamily: assets.fontFamily.NotoSans.Bold }}>
                {" "}
                2 business days{" "}
              </Text>
              to confirm the timing.
            </Text>
          </InformationCard>

          <InformationCard
            editTestId="confirmation-edit-btn-service"
            accessibilityLabel="confirmation-edit-btn-service"
            title="Service Details"
            data={serviceInfo}
          />

          <View style={{ paddingHorizontal: wp(4) }}>
            <View style={styles.paddingTop}>
              <TextWithValue
                title={"Test(s) Fees"}
                value={formData?.testFees}
              />
            </View>
            <View style={styles.paddingTop}>
              {!isEmpty(formData?.extra_charge) ? (
                <TextWithValue
                  title={"Collection Fees (" + "Other Medical Test" + ")"}
                  value={formData?.deliveryFees}
                />
              ) : (
                <TextWithValue
                  title={"Collection Fees"}
                  value={formData?.deliveryFees}
                />
              )}
            </View>
            {!isEmpty(formData?.extra_charge) &&
              isArray(formData?.extra_charge) &&
              formData?.extra_charge?.map((v) => (
                <View style={styles.paddingTop}>
                  <TextWithValue
                    title={"Collection Fees (" + v?.title + ")"}
                    value={v?.amount}
                  />
                </View>
              ))}

            <View style={styles.paddingTop}>
              <TextWithValue
                title={"Total"}
                value={formData?.total}
                titleStyle={styles.titleText}
                valueStyle={styles.valueText}
              />
            </View>

            <View style={styles.paddingTop}>
              <CheckBox
                testID="homeTestingConfirmation-agreement-checkbox"
                accessibilityLabel="homeTestingConfirmation-agreement-checkbox"
                checked={isChecked}
                onClick={handleCheckPress}
                embedStyle={{}}
              >
                <Text style={styles.normalText}>
                  I have read and agreed to the{" "}
                  <PopupTandC
                    onPress={() => {
                      const data = {
                        eventType: "views", //views
                        currentPage:
                          "terms and conditions/confirm your details/home medical test/np one",
                        previousPage:
                          "confirm your details/home medical test/np one",
                        profile: profile,
                        // formName: "Home Testing Form",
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
                          "privacy policy/confirm your details/home medical test/np one",
                        previousPage:
                          "confirm your details/home medical test/np one",
                        profile: profile,
                        // formName: "Home Testing Form",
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
                testID="homeTestingConfirmation-payment-btn"
                accessibilityLabel="homeTestingConfirmation-payment-btn"
                text="Proceed To Payment"
                onPress={handleProceedPaymentPress}
              />
            </View>
          </View>
        </Animated.ScrollView>

        <EditInformationModal
          isPatientInfo
          title="Patient Information"
          type="fullscreen"
          showModal={editPatientDetails}
          clickHandler={() => setEditPatientDetails(false)}
          defaultValues={{
            patientName: formData?.patientName || "",
            patientNumber: formData?.patientNumber || "",
            contactEmail: formData?.contactEmail || "",
            addressLine1: formData?.addressLine1 || "",
            addressLine2: formData?.addressLine2 || "",
            region: formData?.region || "",
          }}
          onSaveButtonPress={(values) => {
            const data = {
              eventType: "interactions", //views
              currentPage:
                "edit patient information/confirm your details/home medical test/np one",
              previousPage: "confirm your details/home medical test/np one",
              profile: profile,
              formName: "Home Testing Form",
              cta: "patientinfo:Save",
              type: "other",
            };
            xdmEdgeSendEvent(data);

            handleSavePress(values);
          }}
          hasDeliveryAddress
          hasEmailInfo
          continueHandler={handleContinueBtn}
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
                "edit contact information/confirm your details/home medical test/np one",
              previousPage: "confirm your details/home medical test/np one",
              profile: profile,
              // formName: "Home Testing Form",
              cta: "contactinfo:Save",
              type: "other",
            };
            xdmEdgeSendEvent(data);

            handleSavePress(values);
          }}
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

export default HomeTestingConfirmation;
