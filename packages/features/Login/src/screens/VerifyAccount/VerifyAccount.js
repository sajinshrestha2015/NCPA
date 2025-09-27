import React, { useState, useEffect } from "react";
import { Linking, Text, TouchableOpacity, View } from "react-native";
import { Controller, useForm } from "react-hook-form";
import { useAuth, useTimer } from "@metlife-apac/react-hooks";
import { InputOTP } from "@metlife-one/input";
import { MetLifeButton } from "@metlife-one/button";
import { Modal } from "@metlife-one/modal";
import { styles } from "./VerifyAccount.styles";
import { CustomLoader } from "../../components/CustomLoader";

export const VerifyAccount = ({
  index,
  mobileNumber,
  password,
  onVerifyOtpSuccess,
}) => {
  const {
    control,
    handleSubmit,
    formState: { errors, submitCount },
  } = useForm({
    shouldFocusError: false,
  });
  const { verifyOtp, isLoading, login } = useAuth();
  const [isExpired, setIsExpired] = useState(false);
  const [isOtpInvalid, setIsOtpInvalid] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [errorCount, setErrorCount] = useState(0);
  const [isErrorExceeded, setIsErrorExceeded] = useState(false);
  const [isResendExceeded, setIsResendExceeded] = useState(false);
  const OTP_ERR_MSG = "Please try again with correct Verification Code";
  const [enableButton, setEnableButton] = useState(false);
  const time = new Date();
  time.setSeconds(time.getSeconds() + 120);

  // resend click should be restricted in every
  // of 2 mins for more than 6 times (112423).
  const [resendCount, setResendCount] = useState(0);

  const resendTimer = () => {
    const expiryTime = new Date();
    expiryTime.setSeconds(expiryTime.getSeconds() + 1800);
    setResendTimerValue(expiryTime);
  };

  const [resendTimerValue, setResendTimerValue] = useState(0);

  // error modal should be shown after user
  // entered wrong otp more then 6 times.
  useEffect(() => {
    if (errorCount > 6) {
      setIsErrorExceeded(true);
      resendTimer();
    }
  }, [errorCount]);

  const onVerify = async (code) => {
    if (errorCount <= 6 && !isResendExceeded) {
      try {
        await verifyOtp(mobileNumber, code?.otp || code);
        resendTimer();
        onExpireExceedTimer();
        onExpireResendExceedTimer();
        onVerifyOtpSuccess();
      } catch (error) {
        setErrorCount((prev) => prev + 1);
        setIsOtpInvalid(true);
        setErrorMessage(OTP_ERR_MSG);
      }
    } else {
      setIsErrorExceeded(true);
      setEnableButton(false);
    }
  };

  useEffect(() => {
    if (resendCount > 6) {
      setIsErrorExceeded(true);
      setIsExpired(true);
    }
  }, [submitCount, resendCount]);

  const onResend = async () => {
    if (resendCount <= 6) {
      setResendCount((resendCount) => resendCount + 1);
      await login(mobileNumber, password);
      setIsExpired(false);
      setResendTimerValue(0);
    } else {
      resendTimer(); //set timer to 30 mins.
      setIsErrorExceeded(true);
      setIsResendExceeded(true);
    }
  };

  //For Enter OTP Error Exceeded
  const onExpireExceedTimer = (value) => {
    setIsExpired(true);
  };

  //For Resend Count Exceeded
  const onExpireResendExceedTimer = (value) => {
    setResendCount(0);
    setErrorCount(0);
    setResendTimerValue(0);
    setIsErrorExceeded(false);
    setIsResendExceeded(false);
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
          {index === 1 && (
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
                  message: "Invalid verification code",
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
            {!isResendExceeded && !isExpired && index === 1 && (
              <Text style={styles.timerText}>
                Request to resend in{" "}
                <Timer expiryTimestamp={time} onExpire={onExpireExceedTimer} />{" "}
                mins.
              </Text>
            )}
            {isExpired && !isLoading && (
              <TouchableOpacity
                onPress={onResend}
                disabled={isResendExceeded || errorCount > 6}
              >
                <Text
                  style={
                    isResendExceeded || errorCount > 6
                      ? styles.resendVerificationTextDisabled
                      : styles.resendVerificationText
                  }
                >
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
          {!isErrorExceeded && (
            <MetLifeButton
              isDisabled={!enableButton}
              style={{ marginTop: 30 }}
              isFullWidth
              text="Continue"
              onPress={handleSubmit(onVerify)}
            />
          )}
        </View>
      </View>

      {/* Error Exceeded Modal */}
      <Modal
        isVisible={isErrorExceeded}
        onPressClose={() => setIsErrorExceeded(false)}
        onPressBackdrop={() => setIsErrorExceeded(false)}
      >
        <View style={styles.modalContentContainer}>
          <Text style={styles.modalTitle}>
            Exceed number of verification code entries
          </Text>
          <Text style={styles.modalSubtitle}>
            {"You have exceeded maximum wrong entries.\n Please re-try after "}
            <Timer
              expiryTimestamp={resendTimerValue}
              onExpire={onExpireResendExceedTimer}
            />
            {" mins."}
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
