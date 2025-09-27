import React, { useState, useEffect, useContext } from "react";
import { Text, View, ScrollView, Platform, Linking } from "react-native";
import { Button } from "@metlife-one/button";
import styles from "./Otp.styles";
import OTPInput from "../components/OTPInput";
import SmsRetriever from "react-native-sms-retriever";
import { Context } from "../../Stores/otp/index";
import { Context as AuthContext } from "../../../Login/Stores";
import { CustomModal } from "@metlife-one/custommodal";
import Config from "react-native-config";

const Otp = ({
  navigation,
  username,
  clickHandler,
  backHandler,
  Token,
  onVerifyOTPSuccess,
}) => {
  const axiosConfig = {
    baseURL: Config.API_URL + "/otp/v1/",
    timeout: 100000,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,PUT,POST,DELETE,PATCH,OPTIONS",
      "Access-Control-Allow-Headers":
        "Origin, Content-Type, Access-Control-Allow-Headers, Authorization, X-Auth-Token",
      "Content-Type": "application/json",
      // platform: DEVICE_OS,
      // appVersion: APPLICATION_VERSION,
      Authorization: `Bearer ${Token}`,
    },
  };

  const { verifyOTP, resendOtp } = useContext(Context);
  const { loadProfile } = useContext(AuthContext);
  const [timerCount, setInitialTime] = useState(120);
  const [second, setSecond] = useState(0);
  const [minutes, setMinutes] = useState(2);
  const [savedOtp, setSavedOtp] = useState("");
  const [errOtp, setErrOtp] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [otpData, setOtpData] = useState("");
  const [userName, setUserName] = useState("");
  const [lockError, setLockError] = useState("");
  const [isLock, setIsLock] = useState(true);

  let timeOut;
  useEffect(() => {
    if (timerCount >= 0) {
      timeOut = setTimeout(() => {
        setInitialTime(timerCount - 1);
        setMinutes(Math.floor((timerCount / 60) % 60));
        setSecond(Math.floor(timerCount % 60));
      }, 1000);
    }
  }, [timerCount]);

  useEffect(() => {
    setIsLock(false);
  }, []);

  useEffect(() => {
    if (otpData?.length == 6) {
      onVerifyClicked();
    }
  }, [otpData]);

  const onVerifyClicked = async () => {
    const result = await verifyOTP(
      { userName: userName, userEnteredOTP: otpData },
      axiosConfig
    );
    if (result?.data?.data?.status == "success") {
      setErrOtp("");

      onVerifyOTPSuccess(userName, Token);

      // navigation.navigate("Home", { name: "QA" });
      clickHandler(); // Hide the modal after login process complete
      backHandler(); // Reset modal display to login view after OTP verified successful
    } else if (result?.data?.status == "fail") {
      if (
        result?.data?.errors[0].errCode == "2003" ||
        result?.data?.errors[0].errCode == "2004" ||
        result?.data?.errors[0].errCode == "2012"
      ) {
        setLockError(result?.data?.errors[0].desc);
        setShowModal(true);
      } else {
        setErrOtp(result?.data?.errors[0].desc);
      }
    } else if (result?.data?.status == "Input Validation Failed") {
      setErrOtp(result?.data?.errors[0]);
    }
  };

  const onResendOTP = async () => {
    setMinutes(1);
    setSecond(59);
    const result = await resendOtp({ userName: userName }, axiosConfig);
    if (result?.data?.data?.status == "success") {
      setInitialTime(119);
    } else {
      setLockError(result?.data?.errors[0].desc);
      setIsLock(true);
      setShowModal(true);
    }
  };

  const handleOtpValue = (otpval) => {
    setOtpData(otpval);
  };

  const registerSMSListener = async () => {
    try {
      const registered = await SmsRetriever.startSmsRetriever();
      if (registered) {
        try {
          SmsRetriever.addSmsListener((event) => {
            setSavedOtp(event?.message?.substring(22, 28));
            SmsRetriever.removeSmsListener();
          });
        } catch (error) {
          // __DEV__ && console.log(error);
        }
      }
    } catch (error) {
      // __DEV__ && console.log(JSON.stringify(error));
    }
  };

  useEffect(() => {
    setUserName(username);
    registerSMSListener();
  }, []);

  const doSetShowModal = () => {
    setShowModal(!showModal);
  };

  const supportHandler = () => {
    let number = "";
    if (Platform.OS === "ios") {
      number = `telprompt:${"+977-1-5970166"}`;
    } else {
      number = `tel:${"+977-1-5970166"}`;
    }
    Linking.openURL(number);
  };

  return (
    <View style={[styles.container]}>
      <View style={[styles.textContainer]}>
        <Text style={[styles.headerText]}>Verify Your Account</Text>
        <Text style={[styles.descText]}>
          Your verification code has been sent to your registered mobile ending{" "}
          {userName?.substring(userName.length - 4, userName.length)}
        </Text>
      </View>
      <View style={{ alignItems: "center" }}>
        <OTPInput
          savedOtp={savedOtp}
          errorMsg={errOtp}
          otpValue={handleOtpValue}
        />
      </View>
      {timerCount >= 0 ? (
        <Text style={[styles.timerText]}>
          Request to resend in {minutes}:{second < 10 ? "0" + second : second}{" "}
          mins
        </Text>
      ) : (
        <Text
          style={isLock ? [styles.resendTextDisable] : [styles.resendText]}
          onPress={isLock ? null : () => onResendOTP()}
        >
          Send verification code again
        </Text>
      )}
      <View style={[styles.spcae]} />
      <View style={[styles.supportContainer]}>
        <Text style={[styles.supportText]}>
          If you did not receive your verification code after several requests,
          please contact{" "}
        </Text>
        <Text style={[styles.supportLink]} onPress={supportHandler}>
          Customer Support.
        </Text>
      </View>
      <View style={[styles.buttonContainer]}>
        <Button text="Continue" onPress={() => onVerifyClicked()} />
      </View>
      <CustomModal
        showModal={showModal}
        clickHandler={doSetShowModal}
        showBackArrow={false}
        type="otpLock"
      >
        <View style={styles.otpContainer}>
          <Text style={styles.otpTitle}>
            Exceed number of verification code entries
          </Text>
          <Text style={styles.otpDesc}>{lockError}</Text>
          <Button
            text="Contact Customer Support"
            onPress={() => {
              supportHandler();
            }}
          />
        </View>
      </CustomModal>
    </View>
  );
};

export { Otp };
