import React, { useContext, useState, memo } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { MetLifeButton } from "@metlife-one/button/src";
import { Input } from "@metlife-one/input";
import { HeaderInnerPage } from "@metlife-one/header";
import { Controller, useForm } from "react-hook-form";
import Toast from "react-native-toast-message";
import {
  Dimensions,
  Image,
  Linking,
  StyleSheet,
  Text,
  View,
  Alert,
} from "react-native";
import * as Yup from "yup";
import { Modal } from "@metlife-one/modal";
import { API_CHANGEPASSWORD } from "../../data";
import { useAuth, useBiometrics } from "@metlife-apac/react-hooks";
import { Loader } from "@metlife-one/loader";
import { ServerErrorModal } from "@metlife-one/servererrormodal";
import { checked, close } from "../../../assets/icons";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";
import { axiosPrivate } from "@metlife-one/apiclient";

const { width, height } = Dimensions.get("window");
const EnterNewPassword = ({ navigation, route }) => {
  const { profile, token, logout } = useAuth();
  const { disableBiometrics, saveCredentials } = useBiometrics();
  const { oldPassword } = route.params;
  const [isLoading, setIsLoading] = useState(false);
  const [showServerErrorModal, setShowServerErrorModal] = useState(false);
  const [showUserExistsModal, setShowUserExistsModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSameOldPassword, setIsSameOldPassword] = useState(false);

  const formSchema = Yup.object().shape({
    password: Yup.string()
      .min(8)
      .matches(/[a-zA-Z]/, "Must contain at least one alphabet character")
      .max(40)
      .matches(
        /^(?!.*(metlife|password)).*$/i,
        'Must not contain the words "metlife" or "password"'
      ) // Rule to not contain "metlife" or "password", case insensitive
      .minNumber(1)
      .notOneOf([oldPassword])
      .required(),
    confirmPassword: Yup.string()
      .required("Confirm Password is required")
      .oneOf([Yup.ref("password")], "Passwords do not match"),
  });
  const {
    control,
    formState: { errors, isDirty },
    trigger,
    handleSubmit,
    reset,
  } = useForm({
    resolver: yupResolver(formSchema),
    mode: "onChange",
    criteriaMode: "all",
  });

  const onUpdate = async (data) => {
    const { password, confirmPassword } = data;
    const formattedData = {
      mobileNumber: profile?.mobileNumber,
      oldPassword: oldPassword,
      newPassword: password,
      confirmPassword: confirmPassword,
    };
    try {
      setShowServerErrorModal(false);
      setIsLoading(true);
      const res = await axiosPrivate.post(API_CHANGEPASSWORD, formattedData);

      if (res.status === 200) {
        try {
          await disableBiometrics();
          await saveCredentials(profile?.mobileNumber, password);
        } catch (error) {
          console.error(error);
        }
        setIsLoading(false);
        navigation.navigate("ChangePasswordSuccess");
        reset();
        logout();
      }
    } catch (error) {
      const errorData = error?.response?.data;

      setIsSameOldPassword(false);
      if (errorData?.errCode === 1054 || errorData?.errCode === 1055) {
        Toast.show({
          type: "error",
          visibilityTime: 8000,
          text1:
            errorData?.errDesc ||
            "Something went wrong : " + errorData?.errCode,
        });
        setIsLoading(false);
        return;
      }
      if (error.message === "Request failed with status code 400") {
        setErrorMessage(error.response.data.errors[0].desc);
        setIsLoading(false);
        setShowUserExistsModal(true);
      } else if (error?.errCode === 1002) {
        setErrorMessage(
          "The password cannot be changed because it has not been long enough since the last password change"
        );
        setIsLoading(false);
        setShowUserExistsModal(true);
      } else if (errorData?.errCode === 1030 || error?.errCode === 1030) {
        setIsSameOldPassword(true);
      } else {
        setIsLoading(false);
        setShowServerErrorModal(true);
      }
    }
  };
  const showAlert = () =>
    Alert.alert("", "Do you really want to exit the page?", [
      {
        text: "No",
        style: "cancel",
      },
      {
        text: "Yes",
        onPress: () => navigation.navigate("Profile"),
      },
    ]);
  __DEV__ && console.log("here");
  const handleBack = () => {
    isDirty ? showAlert() : navigation.goBack();
  };
  const [showPasswordValidation, setShowPasswordValidation] = useState(false);
  return (
    <>
      <HeaderInnerPage
        title="Change Password"
        onPressBack={handleBack}
        onPressClose={handleBack}
      />
      {isLoading && <Loader />}
      <View style={styles.container}>
        {/* Title Section */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Enter Your new Password</Text>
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
                onChangeText={(val) => {
                  onChange(val);
                  trigger("confirmPassword");
                }}
                isError={errors?.password || isSameOldPassword ? true : false}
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
                text="Not be the same as your old password"
                isDirty={isDirty}
                errorType={errors.password?.types.notOneOf}
              />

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
                text={"do NOT include 'MetLife', 'password', or your username"}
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

        {/* Footer Section */}
        <View style={styles.footerContainer}>
          <MetLifeButton
            style={{ marginTop: 30 }}
            isFullWidth
            text="Update"
            onPress={handleSubmit(onUpdate)}
          />
        </View>

        {/* Server Error Modal */}
        <ServerErrorModal
          isVisible={showServerErrorModal}
          onPressClose={() => setShowServerErrorModal(false)}
          onPressBackdrop={() => setShowServerErrorModal()}
          onPressPrimaryButton={handleSubmit(onUpdate)}
          onPressSecondaryButton={() => Linking.openURL("tel:+97715970166")}
        />
        {/* User Already Exists */}
        <Modal
          isVisible={showUserExistsModal}
          onPressClose={() => setShowUserExistsModal(false)}
          onPressBackdrop={() => setShowUserExistsModal(false)}
        >
          <View style={styles.modalContentContainer}>
            <Text style={styles.modalTitle}>Something Went Wrong</Text>
            <Text style={styles.modalSubtitle}>
              Please Try again later or call customer support.
              {`\n`}
              {errorMessage}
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
export const TextValidation = memo(({ text, isDirty, errorType }) => {
  return (
    <View style={{ flexDirection: "row" }}>
      {/* {!isDirty && <Text>{`\u2022 `}</Text>} */}
      {isDirty && !errorType && (
        <View
          style={{
            backgroundColor: COLORS?.gray,
            width: 20,
            height: 20,
            borderRadius: 20,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Image
            style={[styles.validationIcon, styles.validationIconCorrect]}
            source={checked}
          />
        </View>
      )}

      {isDirty && errorType && (
        <View
          style={{
            backgroundColor: COLORS?.gray,
            width: 20,
            height: 20,
            borderRadius: 20,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Image
            style={[styles.validationIcon, styles.validationIconError]}
            source={close}
          />
        </View>
      )}
      <Text
        style={[
          styles.passwordValidationText,
          errorType && styles.passwordError,
          { paddingHorizontal: 10 },
        ]}
      >
        {text}
      </Text>
    </View>
  );
});

export { EnterNewPassword };

const styles = StyleSheet.create({
  container: {
    width,
    height: height - 120,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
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
  },
  validationIconError: {
    tintColor: COLORS.white,
  },
  validationIconCorrect: {
    tintColor: COLORS.white,
  },
});
