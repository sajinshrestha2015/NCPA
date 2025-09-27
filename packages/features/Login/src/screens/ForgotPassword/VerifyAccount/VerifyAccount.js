import React, { useState, useEffect } from "react";
import {
  Dimensions,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Controller, useForm } from "react-hook-form";
import { useNavigation } from "@react-navigation/native";
import { useAuth, useTimer } from "@metlife-apac/react-hooks";
import { InputOTP } from "@metlife-one/input";
import { MetLifeButton } from "@metlife-one/button";
import { Modal } from "@metlife-one/modal";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";
import { CustomLoader } from "../../../components/CustomLoader";
import { API_URL_FORGOTPASSWORD_VERIFYOTP } from "../../../utils";
import axios from "axios";

const { width, height } = Dimensions.get("window");
import { API_URL_FORGOTPASSWORD_VERIFY } from "../../../utils";

export const VerifyAccount = ({
  index,
  mobileNumber,
  onVerifyOtpSuccess,
  onChildClose,
  details,
}) => {
  const { verifyOtpRegistration, isLoading } = useAuth();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    shouldFocusError: false,
  });
  const [enableButton, setEnableButton] = useState(false);
  const navigation = useNavigation();
  const [isExpired, setIsExpired] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isOtpInvalid, setIsOtpInvalid] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [errorCount, setErrorCount] = useState(0);
  const [transactionId, setTransactionId] = useState(details.transactionId);
  const [isErrorExceeded, setIsErrorExceeded] = useState(false);
  const time = new Date();
  time.setSeconds(time.getSeconds() + 120);

  useEffect(() => {
    setTransactionId(details?.transactionId);
  }, [details]);

  useEffect(() => {
    if (errorCount > 3) {
      setIsError(true);
    }
  }, [errorCount]);

  const onVerify = async (code) => {
    if (errorCount < 4) {
      try {
        const res = await axios.post(API_URL_FORGOTPASSWORD_VERIFYOTP, {
          transactionId,
          userEnteredOTP: code?.otp || code,
        });
        if (res.status === 200) {
          onVerifyOtpSuccess(res.data.data);
        }
      } catch (error) {
        setErrorCount((prev) => prev + 1);
        setIsOtpInvalid(true);
        setErrorMessage("Please try again with correct Verification Code");
        console.error(error);
      }
    } else {
      alert("Asdfadsfdas");
      setIsErrorExceeded(true);
    }
  };

  const onResend = async () => {
    const payload = { isCustomer: details?.isCustomer };
    if (details?.isCustomer) {
      payload.policyNumber = details?.policyNumber;
    } else {
      payload.mobileNumber = details?.mobileNumber;
    }
    const res = await axios.post(API_URL_FORGOTPASSWORD_VERIFY, payload);
    setTransactionId(res.data.data.transactionId);
    setIsExpired(false);
  };

  return (
    <>
      <View style={styles.container}>
        {isLoading && <CustomLoader />}
        {/* Title Section */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Verify Your Account</Text>
          <Text style={styles.subtitle}>
            Verification code has been sent to your registered mobile ending{" "}
            {mobileNumber?.slice(-4)}
          </Text>
        </View>

        {/* Input Section */}
        <View>
          {index === 2 && (
            <Controller
              name="otp"
              control={control}
              rules={{
                required: {
                  value: true,
                  message: "This field is required",
                },
                minLength: {
                  value: 6,
                  message: "Please try again with correct Verification Code",
                },
              }}
              render={({ field: { onChange } }) => (
                <InputOTP
                  isError={errors.otp || isOtpInvalid ? true : false}
                  errorMessage={errors.otp?.message || errorMessage}
                  onCodeChanged={(code) => {
                    onChange(code);
                    if (code.length == 6) {
                      setEnableButton(true);
                    } else {
                      setEnableButton(false);
                    }
                    setIsOtpInvalid(false);
                  }}
                  onCodeFilled={(code) => {
                    handleSubmit(onVerify(code));
                  }}
                />
              )}
            />
          )}
          <View style={{ marginTop: 15 }}>
            {!isExpired && index === 2 && (
              <Text style={styles.timerText}>
                Request to resend in{" "}
                <Timer
                  expiryTimestamp={time}
                  onExpire={() => setIsExpired(true)}
                />{" "}
                mins.
              </Text>
            )}
            {isExpired && (
              <TouchableOpacity onPress={onResend}>
                <Text style={styles.resendVerificationText}>
                  Send verification code again
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Notification */}
          <View style={styles.notificationContainer}>
            <Text style={styles.notificationText}>
              If you did not receive your verification code after several
              requests, please contact{" "}
              <Text
                onPress={() => Linking.openURL("tel:+97715970166")}
                style={styles.notificationTextLink}
              >
                Customer Support
              </Text>
              .
            </Text>
          </View>
        </View>
        {/* Footer Section */}
        <View style={styles.footerContainer}>
          <MetLifeButton
            style={{ marginTop: 30 }}
            isFullWidth
            isDisabled={!enableButton}
            text="Continue"
            onPress={handleSubmit(onVerify)}
          />
        </View>
      </View>
      {/* Error Modal */}
      <Modal
        isVisible={isError || isErrorExceeded}
        onPressClose={() => setIsError(false)}
        onPressBackdrop={() => setIsError(false)}
      >
        <View style={styles.modalContentContainer}>
          <Text style={styles.modalTitle}>
            You’ve exceeded the maximum number of attempts to enter the correct
            verification code.
          </Text>
          <Text style={styles.modalSubtitle}>
            Please restart the registration process and try again.
          </Text>
          <MetLifeButton
            isFullWidth
            text="Back To Home"
            onPress={() => {
              navigation.navigate("Home");
              setIsErrorExceeded(false);
              setIsError(false);
              onChildClose();
            }}
          />
        </View>
      </Modal>
    </>
  );
};

const Timer = ({ expiryTimestamp, onExpire }) => {
  const { minutes, seconds } = useTimer({
    expiryTimestamp,
    onExpire,
  });
  const zeroPad = (num, places) => String(num).padStart(places, "0");
  return (
    <Text>
      {minutes}:{zeroPad(seconds, 2)}
    </Text>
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
  notificationContainer: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    backgroundColor: COLORS.lightgray,
  },
  notificationText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.darkestgray,
  },
  notificationTextLink: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.blue2,
  },
  timerText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
  },
  resendVerificationText: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 16,
    letterSpacing: -0.16,
    color: COLORS.blue2,
  },
});
