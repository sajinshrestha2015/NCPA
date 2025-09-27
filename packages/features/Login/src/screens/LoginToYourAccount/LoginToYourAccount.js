import React, { useState, useEffect } from "react";
import {
  Image,
  Linking,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Controller, useForm } from "react-hook-form";
import { useBiometrics, useAuth } from "@metlife-apac/react-hooks";
import { Input } from "@metlife-one/input";
import { Checkbox } from "@metlife-one/metlife-one-checkbox";
import { MetLifeButton } from "@metlife-one/button";
import { Modal } from "@metlife-one/modal";
import { ServerErrorModal } from "@metlife-one/servererrormodal";
import { ForgotPassword } from "../ForgotPassword";
import { NeedHelp } from "../NeedHelp";
import { CustomLoader } from "../../components/CustomLoader";
import { fingerScanning, facialScanning } from "../../../assets/icons";
import { styles } from "./LoginToYourAccount.styles";
import { Colors } from "react-native/Libraries/NewAppScreen";
import { COLORS } from "@metlife-one/colors";
import { fontFamily } from "@metlife-one/assets";

export const LoginToYourAccount = ({
  storedUsername,
  onVerifyLoginSuccess = (mobileNumber, password) => {},
  onChildClose,
  version,
  onPressRegisterNow,
}) => {
  const { login, isLoading } = useAuth();
  const {
    isBiometricsEnabled,
    biometricsType,
    promptBiometrics,
    getCredentials,
  } = useBiometrics();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    shouldFocusError: false,
  });
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showInvalidErrorModal, setShowInvalidErrorModal] = useState(false);
  const [showBiometricError, setShowBiometricError] = useState(false);
  const [showServerErrorModal, setShowServerErrorModal] = useState(false);
  const [errorCount, setErrorCount] = useState(0);
  const [isChecked, setIsChecked] = useState(true);

  useEffect(() => {
    if (isBiometricsEnabled) {
      onPressBiometric();
    }
    if (storedUsername) {
      setIsChecked(true);
    }
  }, []);

  useEffect(() => {
    if (errorCount > 3) {
      setShowErrorModal(true);
    }
  }, [errorCount]);

  const onToggleRememberMe = async (checked) => {
    if (!checked) {
      try {
        setIsChecked(false);
        await AsyncStorage.removeItem("@RememberMe");
      } catch (error) {
        console.error(error);
      }
    } else {
      setIsChecked(true);
    }
  };

  const onSubmit = async (data) => {
    setShowServerErrorModal(false);
    if (errorCount < 3) {
      try {
        await login(data.userName, data.password);
        onVerifyLoginSuccess(data.userName, data.password);
        if (isChecked) {
          try {
            await AsyncStorage.setItem("@RememberMe", data.userName);
          } catch (error) {
            console.error(error);
          }
        } else {
          try {
            await AsyncStorage.removeItem("@RememberMe");
          } catch (error) {
            console.error(error);
          }
        }
      } catch (error) {
        if (
          error?.response?.data?.errDesc &&
          error?.response?.data?.errDesc?.includes(
            "Invalid username or invalid password or your account have been locked"
          )
        ) {
          setErrorCount((prev) => prev + 1);
          setShowInvalidErrorModal(true);
        } else {
          setShowServerErrorModal(true);
        }
      }
    } else {
      setShowErrorModal(true);
    }
  };

  const onPressBiometric = async () => {
    if (errorCount < 4) {
      try {
        const prompt = await promptBiometrics();
        if (prompt.success) {
          const { username, password } = await getCredentials();
          await login(username, password);
          onVerifyLoginSuccess(username, password);
        }
      } catch (error) {
        if (
          error.message.includes("Application retry limit exceeded") ||
          error.message.includes("Too many attempts")
        ) {
          setShowBiometricError(true);
        } else {
          __DEV__ && console.error({ error }, "another biometric error");

          setShowServerErrorModal(true);
        }
      }
    } else {
      setShowErrorModal(true);
    }
  };

  return (
    <>
      <View style={styles.container}>
        {isLoading && <CustomLoader />}
        {/* Title Section */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Log in to Your Account</Text>
        </View>

        {/* Input Section */}
        <View>
          <Controller
            name="userName"
            control={control}
            defaultValue={storedUsername}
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
            render={({ field: { ref, value, onChange } }) => (
              <Input
                ref={ref}
                value={value}
                maxLength={10}
                keyboardType="number-pad"
                label="Username (Mobile No.)"
                isError={errors.userName ? true : false}
                errorMessage={errors.userName?.message}
                onChangeText={(value) => {
                  onChange(value);
                }}
              />
            )}
          />
          <Controller
            name="password"
            control={control}
            rules={{
              required: {
                value: true,
                message: "This field is required",
              },
            }}
            render={({ field: { ref, value, onChange } }) => (
              <Input
                style={{ marginTop: 15 }}
                ref={ref}
                value={value}
                secureTextEntry={true}
                keyboardType="default"
                label="Password"
                isError={errors.password ? true : false}
                errorMessage={errors.password?.message}
                onChangeText={onChange}
              />
            )}
          />
        </View>

        {/* Action Section */}
        <View style={styles.actionButtonContainer}>
          <TouchableOpacity
            onPress={() => {
              setShowForgotPassword(true);
            }}
          >
            <Text style={styles.actionButtonText}>Forgot password</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setShowHelp(true)}>
            <Text style={styles.actionButtonText}>Need help?</Text>
          </TouchableOpacity>
        </View>

        {/* Remember Me */}
        <View style={styles.checkboxContainer}>
          <Checkbox
            isChecked={isChecked}
            onCheck={(checked) => {
              onToggleRememberMe(checked);
            }}
          >
            <View style={styles.checkboxTextContainer}>
              <Text style={styles.checkboxText}>Remember Me</Text>
            </View>
          </Checkbox>
        </View>

        {/* Login Button */}
        <View style={styles.loginButtonContainer}>
          <MetLifeButton
            style={styles.loginButton}
            isFullWidth={isBiometricsEnabled ? false : true}
            text="Login"
            onPress={handleSubmit(onSubmit)}
          />
          {isBiometricsEnabled && (
            <Pressable
              style={styles.biometricButtonContainer}
              onPress={onPressBiometric}
            >
              <Image
                style={styles.biometricButtonImage}
                source={
                  biometricsType === "FaceID" ? facialScanning : fingerScanning
                }
              />
            </Pressable>
          )}
        </View>

        {/* Footer Section */}
        <View style={styles.footerContainer}>
          <Text style={styles.footerTextButton}>Do not have an account?</Text>
          <TouchableOpacity onPress={onPressRegisterNow}>
            <Text style={styles.footerTextButtonRegister}>Register Now</Text>
          </TouchableOpacity>
          <Text style={styles.footerTextVersion}>Version {version}</Text>
        </View>
      </View>

      {/* Error Modal */}
      <Modal
        isVisible={showErrorModal}
        onPressClose={() => setShowErrorModal(false)}
        onPressBackdrop={() => setShowErrorModal(false)}
      >
        <View style={styles.modalContentContainer}>
          <Text style={styles.modalTitle}>
            Account locked due to too many failed attempts.
          </Text>
          <Text style={styles.modalSubtitle}>
            You have attempted to log in with the wrong username or password
            more than 3 times. For security reasons, your account is temporarily
            locked. Please contact our customer support team to reactive your
            account.
          </Text>
          <MetLifeButton
            isFullWidth
            text="Call Customer Support"
            onPress={() => Linking.openURL("tel:+97715970166")}
          />
        </View>
      </Modal>

      {/* Invalid Error Modal */}
      <Modal
        isVisible={showInvalidErrorModal}
        onPressClose={() => setShowInvalidErrorModal(false)}
        onPressBackdrop={() => setShowInvalidErrorModal(false)}
      >
        <View style={styles.modalContentContainer}>
          <Text style={styles.modalTitle}>Login Failed</Text>
          <Text style={styles.modalSubtitle}>
            Invalid username or invalid password or your account have been
            locked. Please contact our customer support team to reactive your
            account.
          </Text>
          <MetLifeButton
            isFullWidth
            text="Call Customer Support"
            onPress={() => Linking.openURL("tel:+97715970166")}
          />
        </View>
      </Modal>

      {/* Biometric Error Modal */}
      <Modal
        isVisible={showBiometricError}
        onPressClose={() => setShowBiometricError(false)}
        onPressBackdrop={() => setShowBiometricError(false)}
      >
        <View style={styles.modalContentContainer}>
          <Text style={styles.modalTitle}>Authentication failed.</Text>
          <Text style={styles.modalSubtitle}>
            You have attempted to login in with the wrong biometric login more
            than 3 times. Please login using username and password.
          </Text>
          <MetLifeButton
            isFullWidth
            text="Enter Password"
            onPress={() => setShowBiometricError(false)}
          />
        </View>
      </Modal>

      {/* Server Error Modal */}
      <ServerErrorModal
        isVisible={showServerErrorModal}
        onPressClose={() => setShowServerErrorModal(false)}
        onPressBackdrop={() => setShowServerErrorModal(false)}
        onPressPrimaryButton={handleSubmit(onSubmit)}
        onPressSecondaryButton={() => Linking.openURL("tel:+97715970166")}
      />
      <ForgotPassword
        isVisible={showForgotPassword}
        onPressClose={() => setShowForgotPassword(false)}
        onPressBackdrop={() => setShowForgotPassword(false)}
        onChildClose={() => {
          setShowForgotPassword(false);
          onChildClose();
        }}
        onPressBack={() => setShowForgotPassword(false)}
      />
      <NeedHelp
        isVisible={showHelp}
        onPressClose={() => setShowHelp(false)}
        onPressBackdrop={() => setShowHelp(false)}
        onPressForgotPassword={() => {
          setShowHelp(false);
          setTimeout(() => setShowForgotPassword(true), 350);
        }}
      />
    </>
  );
};
