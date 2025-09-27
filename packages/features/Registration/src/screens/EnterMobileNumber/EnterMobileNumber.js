import React, { useState, useEffect, useRef } from "react";
import {
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  Linking,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import axios from "axios";
import Toast from "react-native-toast-message";
import { Controller, useForm } from "react-hook-form";
import { Input } from "@metlife-one/input";
import { TermsAndCondition } from "@metlife-one/termsandcondition";
import { MetLifeButton } from "@metlife-one/button";
import { Modal } from "@metlife-one/modal";
import { CustomLoader } from "../../components/CustomLoader";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";
import { API_URL_VERIFY } from "../../utils";
import { useAuth } from "@metlife-apac/react-hooks";
import { registrationAnalytics } from "@metlife-one/adobeanalytics";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { xdmEdgeSendEvent } from "../../../../../commons/helper";
import { AppEventsLogger } from "react-native-fbsdk-next";
const { width, height } = Dimensions.get("window");

export const EnterMobileNumber = ({
  onVerifyMobileSuccess = ({
    isCustomer = true,
    mobileNumber = "",
    policyNumber = "",
    name = "",
  }) => {},
  isActiveView,
}) => {
  const { profile } = useAuth();
  const scrollRef = useRef();

  const {
    control,
    handleSubmit,
    formState: { errors, submitCount },
  } = useForm({
    mode: "onBlur",
    shouldFocusError: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [errorCount, setErrorCount] = useState(0);

  const [keyboardVisible, setKeyboardVisible] = useState(false);
  useEffect(() => {
    Keyboard.addListener("keyboardDidShow", () => {
      __DEV__ && console.warn("adsfadsfdas true");
      setKeyboardVisible(true);
    });
    Keyboard.addListener("keyboardDidHide", () => {
      __DEV__ && console.warn("adsfadsfdas false");
      setKeyboardVisible(false);
    });
    Keyboard.addListener("keyboardWillShow", () => {
      __DEV__ && console.warn("adsfadsfdas true");
      setKeyboardVisible(true);
    });
    Keyboard.addListener("keyboardWillHide", () => {
      __DEV__ && console.warn("adsfadsfdas false");
      setKeyboardVisible(false);
    });
  }, []);
  const onVerify = async (data) => {
    const { enteredName, mobileNumber } = data;
    if (errorCount <= 3) {
      setIsLoading(true);
      try {
        const res = await axios.post(API_URL_VERIFY, {
          isCustomer: false,
          mobileNumber,
          name: enteredName,
        });
        if (res.status === 200) {
          // registrationAnalytics("enterMobileAction", profile);
          xdmEdgeSendEvent({
            eventType: "interactions", //views
            currentPage: " enter mobile number/registration/np one",
            previousPage: "policy check/registration/np one",
            profile: profile,
            type: "other", //<other/download/exit>
            cta: "Request Verification Code",
          });
          setIsLoading(false);
          setErrorCount(0);
          setErrorMessage(null);
          onVerifyMobileSuccess({ ...res.data.data, mobileNumber });
        }
      } catch (error) {
        setIsLoading(false);
        setErrorMessage(
          "The mobile number you entered is invalid. Please try again."
        );
        registrationAnalytics(
          "registrationError",
          profile,
          null,
          "NCPA: Account Registration - enter Mobile Number",
          "NCPA: Account Registration - Policy Check",
          `Registration Error`
        );
        setErrorCount(() => errorCount + 1);
        // __DEV__ && console.log("--------error", error);
      }
    } else {
      setShowErrorModal(true);
    }
  };

  useEffect(() => {
    if (errors.mobileNumber?.type === "pattern" && !errors.tnc) {
      setErrorCount((prevCount) => prevCount + 1);
    }
  }, [submitCount]);
  const scrollTo = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollToEnd({ animated: true });
    }
  };
  useEffect(() => {
    if (errorCount > 3) {
      setShowErrorModal(true);
    }
  }, [errorCount]);

  useEffect(() => {
    if (isActiveView === true) {
      // registrationAnalytics("enterMobileState", profile);
      xdmEdgeSendEvent({
        eventType: "views", //views
        currentPage: "enter mobile number/registration/np one",
        previousPage: "policy check/registration/np one",
        profile: profile,
        type: "other", //<other/download/exit>
        errorMessage: undefined,
        experienceObj: {
          _experience: {
            analytics: {
              event1to100: {
                event47: {
                  value: 1,
                },
              },
            },
          },
        },
      });
    }
  }, [isActiveView]);

  useEffect(() => {
    if (errors.tnc) {
      Toast.show({
        text1: errors.tnc?.message,
        type: "error",
        visibilityTime: 8000,
        position: "top",
      });
      const hasOnlyOneTrue = Object.values(errors).length === 1;
      if (hasOnlyOneTrue) {
        scrollTo();
      }
    } else {
      Toast.hide();
    }
  }, [errors.tnc]);

  return (
    <>
      <View style={styles.container}>
        {isLoading && <CustomLoader />}

        <KeyboardAwareScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          resetScrollToCoords={{ x: 0, y: 0 }}
          scrollEnabled={true}
        >
          {/* Title Section */}
          <View style={styles.textContainer}>
            <Text style={styles.title}>Enter Your Name and Mobile Number</Text>
            <Text style={styles.subtitle}>
              We will send a verification code to the mobile number that you
              enter below
            </Text>
          </View>

          {/* Input Section */}
          <View style={{ paddingBottom: 16 }}>
            <Controller
              name="enteredName"
              control={control}
              rules={{
                required: {
                  value: true,
                  message: "This field is required",
                },
                pattern: {
                  value: /^[a-zA-Z ]+$/,
                  message: "The name you entered is invalid.",
                },
              }}
              render={({ field: { ref, value, onChange, onBlur } }) => (
                <Input
                  ref={ref}
                  value={value}
                  keyboardType="default"
                  label="Your Name"
                  autoCapitalize="words"
                  isError={errors.enteredName ? true : false}
                  errorMessage={errors.enteredName?.message}
                  onChangeText={onChange}
                  onBlur={onBlur}
                />
              )}
            />
            <Controller
              name="mobileNumber"
              control={control}
              rules={{
                required: {
                  value: true,
                  message: "This field is required",
                },
                pattern: {
                  value: /^9\d{9}$/,
                  message:
                    "The mobile number you entered is invalid. Please try again.",
                },
              }}
              render={({ field: { ref, value, onChange, onBlur } }) => (
                <Input
                  style={{ marginTop: 15 }}
                  ref={ref}
                  value={value}
                  maxLength={10}
                  keyboardType="number-pad"
                  label="Username (Mobile No.)"
                  isError={errors.mobileNumber || errorMessage ? true : false}
                  errorMessage={errors.mobileNumber?.message || errorMessage}
                  onChangeText={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </View>
          {keyboardVisible && (
            <Controller
              name="tnc"
              control={control}
              rules={{
                required: {
                  value: true,
                  message:
                    "You must agree to the Terms and Conditions and Privacy Statement of MetLife services to proceed.",
                },
              }}
              render={({ field: { ref, value, onChange } }) => (
                <TermsAndCondition
                  ref={ref}
                  isChecked={value}
                  onCheck={onChange}
                  isError={errors.tnc ? true : false}
                />
              )}
            />
          )}
        </KeyboardAwareScrollView>

        <KeyboardAvoidingView
          behavior={Platform.OS == "ios" ? "position" : "padding"}
          keyboardVerticalOffset={Platform.OS == "ios" ? 115 : 145}
          style={[styles.footerContainer]}
        >
          {/* Footer Section */}

          <View style={{ backgroundColor: "white" }}>
            {!keyboardVisible && (
              <Controller
                name="tnc"
                control={control}
                rules={{
                  required: {
                    value: true,
                    message:
                      "You must agree to the Terms and Conditions and Privacy Statement of MetLife services to proceed.",
                  },
                }}
                render={({ field: { ref, value, onChange } }) => (
                  <TermsAndCondition
                    ref={ref}
                    isChecked={value}
                    onCheck={onChange}
                    isError={errors.tnc ? true : false}
                  />
                )}
              />
            )}
          </View>
          <View style={{ backgroundColor: "white" }}>
            <MetLifeButton
              style={{ marginVertical: 12 }}
              isFullWidth
              text="Request Verification Code"
              onPress={handleSubmit(onVerify, (err) => {
                AppEventsLogger.logEvent("fb_mobile_failure_registration", {
                  [AppEventsLogger.AppEventParams.RegistrationMethod]: "phone",
                  error_at: "Enter Your Name and Mobile Number",
                  error_type: "validation",
                  error_message: Object.entries(err)
                    .map((v) => v[0] + " - " + v[1]?.message)
                    .toString(),
                });
                xdmEdgeSendEvent({
                  eventType: "interactions", //views
                  currentPage: "enter mobile number/registration/np one",
                  previousPage: "policy check/registration/np one",
                  profile: profile,
                  type: "other", //<other/download/exit>
                  cta: "Request Verification Code",
                  errorMessage: Object.entries(err)
                    .map((v) => v[0] + " - " + v[1]?.message)
                    .toString(),
                });
              })}
            />
          </View>
        </KeyboardAvoidingView>
      </View>

      {/* Error Modal */}
      <Modal
        isVisible={showErrorModal}
        onPressClose={() => setShowErrorModal(false)}
        onPressBackdrop={() => setShowErrorModal(false)}
      >
        <View style={styles.modalContentContainer}>
          <Text style={styles.modalTitle}>
            You have entered an invalid mobile number several times.
          </Text>
          <Text style={styles.modalSubtitle}>
            Please try again with a different mobile number or contact Customer
            Support for assistance.
          </Text>
          <MetLifeButton
            isFullWidth
            text="Call Customer Support"
            onPress={() => Linking.openURL("tel:+97715970166")}
          />
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    width,
    height: height - 120,
    paddingHorizontal: 16,
  },
  textContainer: {
    marginTop: 100,
    marginBottom: 20,
  },
  title: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 28,
    letterSpacing: -0.25,
    color: COLORS.darkestgray,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
    textAlign: "center",
    marginTop: 10,
  },
  updateButton: {
    marginTop: 20,
  },
  updateButtonText: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.blue2,
  },
  footerContainer: {
    justifyContent: "flex-end",
    marginBottom: 12,
  },
  modalContentContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 35,
  },
  modalTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    lineHeight: 24,
    color: COLORS.darkestgray,
    marginBottom: 20,
  },
  modalSubtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
    marginBottom: 30,
  },
  modalInfoContainer: {
    height: height - 120,
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 35,
  },
});
