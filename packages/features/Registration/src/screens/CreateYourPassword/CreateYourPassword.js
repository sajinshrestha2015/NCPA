import React, { memo, useState, useEffect } from "react";
import axios from "axios";
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Linking,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Input } from "@metlife-one/input";
import { Modal } from "@metlife-one/modal";
import { AppEventsLogger } from "react-native-fbsdk-next";
import { MetLifeButton } from "@metlife-one/button";
import { ServerErrorModal } from "@metlife-one/servererrormodal";
import { CustomLoader } from "../../components/CustomLoader";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";
import { checked, close } from "../../../assets/icons";
import { passwordSchema } from "./password-schema";
import { API_URL_REGISTER } from "../../utils";
import { useAuth } from "@metlife-apac/react-hooks";
import { registrationAnalytics } from "@metlife-one/adobeanalytics";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { xdmEdgeSendEvent } from "../../../../../commons/helper";
import { TextValidation } from "../../../../Profile/src/screens/ChangePassword/EnterNewPassword";
import { useDispatch } from "react-redux";
const { width, height } = Dimensions.get("window");

export const CreateYourPassword = ({
  onSuccessCreatePassword,
  details,
  isActiveView,
}) => {
  const {
    control,
    formState: { errors, isDirty },
    trigger,
    handleSubmit,
    reset,
  } = useForm({
    resolver: yupResolver(passwordSchema),
    mode: "onChange",
    criteriaMode: "all",
  });
  const dispatch = useDispatch();

  const { profile } = useAuth();

  const [isLoading, setIsLoading] = useState(false);
  const [showServerErrorModal, setShowServerErrorModal] = useState(false);
  const [showUserExistsModal, setShowUserExistsModal] = useState(false);

  const onSubmit = async (data) => {
    const { password } = data;
    try {
      setShowServerErrorModal(false);
      setIsLoading(true);
      const res = await axios.post(API_URL_REGISTER, {
        transactionId: details.transactionId,
        isCustomer: details.isCustomer,
        userName: details.mobileNumber,
        policyNumber: details.policyNumber,
        password,
        name: details.enteredName,
      });
      if (res.status === 200) {
        dispatch({ type: "IS_LOGGEDIN_USER", payload: true });
        xdmEdgeSendEvent({
          eventType: "interactions", //views
          currentPage: "create password/registration/np one",
          previousPage: "verify your account/registration/np one",
          profile: profile,
          cta: "Create Password",
          type: "other", //<other/download/exit>
        });
        setIsLoading(false);
        onSuccessCreatePassword(password, res.data.data.mobileNumber);
        reset();
      }
    } catch (error) {
      AppEventsLogger.logEvent("fb_mobile_failure_registration", {
        [AppEventsLogger.AppEventParams.RegistrationMethod]: "phone",
        error_at: "Create Your Password",
        error_type: "server_api",
        error_message: error?.message,
      });

      xdmEdgeSendEvent({
        eventType: "interactions", //views
        currentPage: "create password/registration/np one",
        previousPage: "verify your account/registration/np one",
        profile: profile,
        cta: "Create Password",
        type: "other", //<other/download/exit>
        errorMessage: error?.message,
      });
      if (error.message === "Request failed with status code 409") {
        setIsLoading(false);
        setShowUserExistsModal(true);
      } else {
        setIsLoading(false);
        setShowServerErrorModal(true);
      }
    }
  };
  const [showPasswordValidation, setShowPasswordValidation] = useState(false);
  useEffect(() => {
    if (isActiveView === true) {
      // registrationAnalytics("createPasswordState", profile);
      xdmEdgeSendEvent({
        eventType: "views", //views
        currentPage: "create password/registration/np one",
        previousPage: "verify your account/registration/np one",
        profile: profile,
        type: "other", //<other/download/exit>
      });
    }
  }, [isActiveView]);

  return (
    <>
      <View style={styles.container}>
        {isLoading && <CustomLoader />}
        <KeyboardAwareScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          resetScrollToCoords={{ x: 0, y: 0 }}
          scrollEnabled={true}
        >
          {/* Title Section */}
          <View style={styles.textContainer}>
            <Text style={styles.title}>Create Your Password</Text>
          </View>

          {/* Input Section */}
          <View>
            <Controller
              name="password"
              control={control}
              render={({ field: { ref, value, onChange } }) => (
                <Input
                  ref={ref}
                  value={value}
                  secureTextEntry={true}
                  keyboardType="default"
                  label="Password"
                  onChangeText={(val) => {
                    onChange(val);
                    trigger("confirmPassword");
                  }}
                  inputTextStyle={
                    errors?.password
                      ? { color: COLORS.red }
                      : { color: COLORS.black }
                  }
                  onFocus={() => {
                    setShowPasswordValidation(true);
                  }}
                  onBlur={() => {
                    setShowPasswordValidation(false);
                  }}
                  isError={errors?.password ? true : false}
                />
              )}
            />

            {/* Password Validation Section */}
            {showPasswordValidation && (
              <View style={styles.paswwordValidationContainer}>
                <Text style={styles.passwordValidationTitle}>
                  Your new password should include:
                </Text>

                <TextValidation
                  text="8 to 40 characters"
                  isDirty={isDirty}
                  errorType={
                    errors.password?.types.min || errors.password?.types.max
                  }
                />
                <TextValidation
                  text="At least 1 alphabetical character"
                  isDirty={isDirty}
                  errorType={errors.password?.types?.matches}
                />
                <TextValidation
                  text="At least 1 numeric character"
                  isDirty={isDirty}
                  errorType={errors.password?.types?.minNumber}
                />
                <TextValidation
                  text={
                    "do NOT include 'MetLife', 'password', or your username"
                  }
                  isDirty={isDirty}
                  errorType={errors.password?.types?.matches}
                />
              </View>
            )}
            <Controller
              name="confirmPassword"
              control={control}
              render={({ field: { ref, value, onChange } }) => (
                <Input
                  ref={ref}
                  value={value}
                  style={{ marginTop: 15 }}
                  inputTextStyle={
                    errors?.confirmPassword
                      ? { color: COLORS.red }
                      : { color: COLORS.teal }
                  }
                  secureTextEntry={true}
                  keyboardType="default"
                  label="Confirm Password"
                  onChangeText={onChange}
                  isError={errors?.confirmPassword ? true : false}
                  errorMessage={errors?.confirmPassword?.message}
                />
              )}
            />
          </View>
        </KeyboardAwareScrollView>
        <KeyboardAvoidingView
          behavior={Platform.OS == "ios" ? "position" : "padding"}
          keyboardVerticalOffset={Platform.OS == "ios" ? 115 : 145}
          style={[styles.footerContainer]}
        >
          {/* Footer Section */}

          <View style={{ backgroundColor: "white" }}>
            <MetLifeButton
              style={{ marginVertical: 12 }}
              isFullWidth
              text="Create Password"
              onPress={handleSubmit(onSubmit, (err) => {
                AppEventsLogger.logEvent("fb_mobile_failure_registration", {
                  [AppEventsLogger.AppEventParams.RegistrationMethod]: "phone",
                  error_at: "Create Your Password",
                  error_type: "validation",
                  error_message: Object.entries(err)
                    .map((v) => v[0] + " - " + v[1]?.message)
                    .toString(),
                });
                xdmEdgeSendEvent({
                  eventType: "interactions", //views
                  currentPage: "create password/registration/np one",
                  previousPage: "verify your account/registration/np one",
                  profile: profile,
                  cta: "Create Password",
                  type: "other", //<other/download/exit>
                  errorMessage: Object.entries(err)
                    .map((v) => v[0] + " - " + v[1]?.message)
                    .toString(),
                });
              })}
            />
          </View>
        </KeyboardAvoidingView>

        {/* Server Error Modal */}
        <ServerErrorModal
          isVisible={showServerErrorModal}
          onPressClose={() => setShowServerErrorModal(false)}
          onPressBackdrop={() => setShowServerErrorModal()}
          onPressPrimaryButton={handleSubmit(onSubmit)}
          onPressSecondaryButton={() => Linking.openURL("tel:+97715970166")}
        />

        {/* User Already Exists */}
        <Modal
          isVisible={showUserExistsModal}
          onPressClose={() => setShowUserExistsModal(false)}
          onPressBackdrop={() => setShowUserExistsModal(false)}
        >
          <View style={styles.modalContentContainer}>
            <Text style={styles.modalTitle}>User already exists.</Text>
            <Text style={styles.modalSubtitle}>
              An account with the mobile number you entered already exists.
              Please use "Forgot Password" to reset your password or contact
              Customer Support for assistance.
            </Text>
            <MetLifeButton
              isFullWidth
              text="Call Customer Support"
              onPress={() => Linking.openURL("tel:+97715970166")}
            />
          </View>
        </Modal>
      </View>
    </>
  );
};

// const TextValidation = memo(({ text, isDirty, errorType }) => {
//   return (
//     <View style={{ flexDirection: "row" }}>
//       {!isDirty && <Text>{`\u2022 `}</Text>}
//       {isDirty && errorType && (
//         <Image
//           style={[styles.validationIcon, styles.validationIconError]}
//           source={close}
//         />
//       )}
//       {isDirty && !errorType && (
//         <Image
//           style={[styles.validationIcon, styles.validationIconCorrect]}
//           source={checked}
//         />
//       )}
//       <Text
//         style={[
//           styles.passwordValidationText,
//           errorType && styles.passwordError,
//           isDirty && !errorType && styles.passwordCorrect,
//         ]}
//       >
//         {text}
//       </Text>
//     </View>
//   );
// });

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
  footerContainer: {
    flex: 1,
    justifyContent: "flex-end",
    marginBottom: 35,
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
  paswwordValidationContainer: {
    marginTop: 20,
  },
  passwordValidationTitle: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 14,
    letterSpacing: -0.14,
    color: COLORS.darkestgray,
    marginBottom: 10,
  },
  passwordValidationText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 14,
    letterSpacing: -0.14,
    color: COLORS.darkestgray,
    marginBottom: 5,
  },
  passwordError: {
    color: COLORS.red,
  },
  passwordCorrect: {
    color: COLORS.teal,
  },
  validationIcon: {
    width: 16,
    height: 16,
    marginTop: 2,
    marginRight: 7,
  },
  validationIconError: {
    tintColor: COLORS.red,
  },
  validationIconCorrect: {
    tintColor: COLORS.teal,
  },
});
