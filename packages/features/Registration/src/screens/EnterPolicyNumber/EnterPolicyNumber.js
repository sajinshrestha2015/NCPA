import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  Dimensions,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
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
import { questionMark } from "../../../assets/icons";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";
import { API_URL_VERIFY } from "../../utils";
import { useAuth } from "@metlife-apac/react-hooks";
import { registrationAnalytics } from "@metlife-one/adobeanalytics";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { xdmEdgeSendEvent } from "../../../../../commons/helper";
const policyImage = require("./policyImage.png");
const { width, height } = Dimensions.get("window");

export const EnterPolicyNumber = ({
  onVerifyPolicySuccess = ({
    isCustomer = true,
    mobileNumber = "",
    policyNumber = "",
  }) => {},
  isActiveView,
}) => {
  const { profile } = useAuth();
  const scrollRef = useRef();
  //most of the places using same error message.
  const INVALID_POLICY_MESSAGE =
    "The policy number you entered is invalid. Please try again.";
  const {
    control,
    handleSubmit,
    formState: { errors, submitCount },
  } = useForm({
    mode: "onChange",
    shouldFocusError: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [errorCount, setErrorCount] = useState(0);
  const [enteredPolicy, setEnteredPolicy] = useState("");
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const scrollTo = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollToEnd({ animated: true });
    }
  };
  useEffect(() => {
    Keyboard.addListener("keyboardDidShow", () => {
      setKeyboardVisible(true);
    });
    Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardVisible(false);
    });
    Keyboard.addListener("keyboardWillShow", () => {
      setKeyboardVisible(true);
    });
    Keyboard.addListener("keyboardWillHide", () => {
      setKeyboardVisible(false);
    });
  }, []);
  const onVerify = async (data) => {
    const { policyNumber } = data;
    if (errorCount <= 3) {
      setIsLoading(true);
      try {
        const res = await axios.post(API_URL_VERIFY, {
          isCustomer: true,
          policyNumber,
        });
        if (res.status === 200) {
          // registrationAnalytics("enterPolicyAction", profile);
          xdmEdgeSendEvent({
            eventType: "interactions", //views
            currentPage: "enter policy number/registration/np one",
            previousPage: "policy check/registration/np one",
            profile: profile,
            type: "other", //<other/download/exit>
            cta: "Request Verification Code",
          });
          setIsLoading(false);
          setErrorCount(0);
          setErrorMessage(null);
          onVerifyPolicySuccess(res.data.data);
        }
      } catch (error) {
        xdmEdgeSendEvent({
          eventType: "interactions", //views
          currentPage: "enter policy number/registration/np one",
          previousPage: "policy check/registration/np one",
          profile: profile,
          type: "other", //<other/download/exit>
          cta: "Request Verification Code",
          errorMessage: error?.response?.data?.errDesc,
        });
        setIsLoading(false);
        if (error?.response?.data?.errors) {
          setErrorMessage(error?.response?.data?.errors[0]?.desc);
        } else {
          setErrorMessage(error?.response?.data?.errDesc);
        }
        setErrorCount((prevCount) => prevCount + 1);
      }
    } else {
      setShowErrorModal(true);
    }
  };

  useEffect(() => {
    if (errors.policyNumber?.type === "pattern" && !errors.tnc) {
      setErrorCount((prevCount) => prevCount + 1);
    }
  }, [submitCount]);

  useEffect(() => {
    if (errorCount > 3) {
      setShowErrorModal(true);
    }
  }, [errorCount]);

  useEffect(() => {
    if (errors.tnc) {
      Toast.show({
        text1: errors.tnc?.message,
        type: "error",
        visibilityTime: 8000,
        position: "top",
      });
      console.log(errors, "<---errors");
      const hasOnlyOneTrue = Object.values(errors).length === 1;
      if (hasOnlyOneTrue) {
        scrollTo();
      }
    } else {
      Toast.hide();
    }
  }, [errors.tnc]);

  useEffect(() => {
    if (isActiveView === true) {
      // registrationAnalytics("enterPolicyState", profile);
      xdmEdgeSendEvent({
        eventType: "views", //views
        currentPage: "enter policy number/registration/np one",
        previousPage: "policy check/registration/np one",
        profile: profile,
        type: "other", //<other/download/exit>
        experienceObj: {
          analytics: {
            event1to100: {
              event47: {
                value: 1,
              },
            },
          },
        },
      });
    }
  }, [isActiveView]);

  return (
    <>
      <View style={styles.container}>
        {isLoading && <CustomLoader />}
        <KeyboardAwareScrollView
          ref={scrollRef}
          contentContainerStyle={{ paddingBottom: 50 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          resetScrollToCoords={{ x: 0, y: 0 }}
          scrollEnabled={true}
        >
          {/* Title Section */}
          <View style={styles.textContainer}>
            <Text style={styles.title}>Enter Your Policy Number</Text>
            <Text style={styles.subtitle}>
              We’ll send a verification code to the registered mobile number
              linked to the policy number entered.
            </Text>
          </View>

          {/* Input Section */}
          <View style={{ paddingBottom: 16 }}>
            <Controller
              name="policyNumber"
              control={control}
              rules={{
                required: {
                  value: true,
                  message: "This field is required",
                },
                pattern: {
                  value: /^[a-zA-Z0-9]*$/,
                  message: INVALID_POLICY_MESSAGE,
                },
              }}
              render={({ field: { ref, value, onChange, onBlur } }) => (
                <Input
                  ref={ref}
                  maxLength={10}
                  value={value}
                  keyboardType="default"
                  label="Policy Number"
                  icon={false}
                  isError={errors.policyNumber || errorMessage ? true : false}
                  errorMessage={errors.policyNumber?.message || errorMessage}
                  onPressIcon={() => setShowInfoModal(true)}
                  onChangeText={(text) => {
                    onChange(text);
                    setEnteredPolicy(text);
                  }}
                  onBlur={onBlur}
                />
              )}
            />
            {/* Update Mobile Number (for MVP2) */}
            <TouchableOpacity
              onPress={() => setShowInfoModal(true)}
              style={styles.updateButton}
            >
              <Text style={styles.updateButtonText}>Need help?</Text>
            </TouchableOpacity>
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
        {/* Footer Section */}

        <KeyboardAvoidingView
          behavior={Platform.OS == "ios" ? "position" : "padding"}
          keyboardVerticalOffset={Platform.OS == "ios" ? 115 : 145}
          style={[styles.footerContainer]}
        >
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
              onPress={handleSubmit(onVerify, (error, ess) => {
                const data = {
                  eventType: "interactions", //views
                  profile: profile,
                  errorMessage: Object.entries(error)
                    .map((v) => v[0] + " - " + v[1]?.message)
                    .toString(),
                  cta: "Submit",
                  type: "other",
                  currentPage: "enter policy number/registration/np one",
                  previousPage: "policy check/registration/np one",
                };

                xdmEdgeSendEvent(data);
              })}
            />
          </View>
        </KeyboardAvoidingView>
      </View>

      {/* Where Can I Find My Policy Modal */}
      <Modal
        height={"100%"}
        isVisible={showInfoModal}
        onPressClose={() => setShowInfoModal(false)}
        onPressBackdrop={() => setShowInfoModal(false)}
      >
        <View style={styles.modalInfoContainer}>
          <ScrollView
            contentContainerStyle={{ flex: 1, paddingBottom: 100 }}
            showsVerticalScrollIndicator={false}
          >
            <View>
              <Text style={styles.modalTitle}>
                Where can I find my Policy Number?
              </Text>
              <Text style={styles.modalSubtitle}>
                {`It is specified in the `}
                <Text style={[styles.modalSubtitle, { fontWeight: "bold" }]}>
                  official MetLife policy document
                </Text>
                {`, which is available in hard or soft copy.`}
              </Text>
            </View>
            <View style={{ borderRadius: 16, flex: 1 }}>
              <Image
                source={policyImage}
                style={{
                  width: "100%",
                  height: "50%",
                  borderTopRightRadius: 8,
                  borderTopLeftRadius: 8,
                }}
              ></Image>
              <View
                style={{
                  padding: 8,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderColor: "#e0e0e0",
                  borderBottomRightRadius: 8,
                  borderBottomLeftRadius: 8,
                }}
              >
                <Text style={[styles.modalSubtitle, { marginBottom: 0 }]}>
                  {`A policy number usually consists of no more than 10 numeric or alphanumeric characters.`}
                </Text>
              </View>
              <View
                style={{
                  padding: 8,
                  marginVertical: 16,
                  backgroundColor: "#e0e0e0",
                  borderColor: "#e0e0e0",
                  borderRadius: 8,
                }}
              >
                <Text style={[styles.modalSubtitle, { marginBottom: 0 }]}>
                  {`Alternatively, you may call our Customer Support to inquire about your policy number.`}
                </Text>
              </View>
            </View>
          </ScrollView>

          <View>
            <MetLifeButton
              isFullWidth
              variant="primary"
              text="Call Customer Support"
              onPress={() => Linking.openURL("tel:+97715970166")}
            />
            <MetLifeButton
              style={{ marginTop: 10 }}
              isFullWidth
              variant="secondary"
              text="Close"
              onPress={() => setShowInfoModal(false)}
            />
          </View>
        </View>
      </Modal>
      {/* Error Modal */}
      <Modal
        isVisible={showErrorModal}
        onPressClose={() => setShowErrorModal(false)}
        onPressBackdrop={() => setShowErrorModal(false)}
      >
        <View style={styles.modalContentContainer}>
          <Text style={styles.modalTitle}>
            You have entered the incorrect policy number several times.
          </Text>
          <Text style={styles.modalSubtitle}>
            Please contact Customer Support to confirm your policy number.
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
