import React, { memo, useEffect, useState } from "react";
import axios from "axios";
import {
  Dimensions,
  Image,
  Linking,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Input } from "@metlife-one/input";
import { Modal } from "@metlife-one/modal";
import { MetLifeButton } from "@metlife-one/button";
import { ServerErrorModal } from "@metlife-one/servererrormodal";
import { CustomLoader } from "../../../components/CustomLoader";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";
import { checked, close } from "../../../../assets/icons";
import { passwordSchema } from "./password-schema";
import { API_URL_FORGOTPASSWORD_SAVE } from "../../../utils";
import { useNavigation } from "@react-navigation/native";
import { TextValidation } from "../../../../../Profile/src/screens/ChangePassword/EnterNewPassword";
import Toast from "react-native-toast-message";
import { useDispatch } from "react-redux";
const { width, height } = Dimensions.get("window");

export const EnterNewPassword = ({
  details,
  onChildClose,
  onSuccessCreatePassword,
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
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [showServerErrorModal, setShowServerErrorModal] = useState(false);
  const [showUserExistsModal, setShowUserExistsModal] = useState(false);
  const [isSameOldPassword, setIsSameOldPassword] = useState(false);

  const CallAPIForgotPassword = async (password, confirmPassword) => {
    return await axios.post(API_URL_FORGOTPASSWORD_SAVE, {
      isCustomer: details?.isCustomer,
      userName: details?.mobileNumber,
      policyNumber: details?.policyNumber,
      transactionId: details?.transactionId,
      newPassword: password,
      confirmPassword: confirmPassword,
    });
  };
  const [showPasswordValidation, setShowPasswordValidation] = useState(false);

  const onSubmit = async (data) => {
    const { password, confirmPassword } = data;
    try {
      setShowServerErrorModal(false);
      setIsLoading(true);
      const res = await CallAPIForgotPassword(password, confirmPassword);
      if (res.status === 200) {
        dispatch({ type: "IS_LOGGEDIN_USER", payload: true });
        onSuccessCreatePassword(password);
        setIsLoading(false);
        onChildClose();
        navigation.navigate("ForgotPasswordSuccess");
        reset();
      }
    } catch (error) {
      setIsLoading(false);
      setIsSameOldPassword(false);
      const errorData = error?.response?.data;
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
      if (errorData?.errCode === 1030) {
        setIsSameOldPassword(true);
      } else if (errorData?.errCode === 1023) {
        setShowUserExistsModal(true);
      } else {
        setShowServerErrorModal(true);
      }
    }
  };

  return (
    <>
      <View style={styles.container}>
        {isLoading && <CustomLoader />}
        {/* Title Section */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Enter Your New Password</Text>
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
                label="Password"
                onChangeText={(val) => {
                  onChange(val);
                  setIsSameOldPassword(false);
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

              {isSameOldPassword && (
                <TextValidation
                  text="Not to be the same as your old password."
                  isDirty={true}
                  errorType={true}
                />
              )}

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
                secureTextEntry={true}
                keyboardType="default"
                inputTextStyle={
                  errors?.confirmPassword
                    ? { color: COLORS.red }
                    : { color: COLORS.teal }
                }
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
            onPress={handleSubmit(onSubmit)}
          />
        </View>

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
            <Text style={styles.modalTitle}>An Error Occured</Text>
            <Text style={styles.modalSubtitle}>
              Please Contact Customer Support for Assistance.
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
