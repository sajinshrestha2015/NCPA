import React, { useState, useRef, useEffect } from "react";
import { Dimensions, ScrollView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Modal } from "@metlife-one/modal";
import { LoginToYourAccount } from "./LoginToYourAccount/LoginToYourAccount";
import { VerifyAccount } from "./VerifyAccount/VerifyAccount";
import { EnableBiometric } from "./EnableBiometric/EnableBiometric";
import { useBiometrics } from "@metlife-apac/react-hooks";
import { version } from "../../utils/constants";

const { width } = Dimensions.get("window");

export const Login = ({
  isVisible,
  onPressClose,
  onPressBackdrop,
  onChildClose,
  onLoginSuccessful,
  onPressRegisterNow,
}) => {
  const { getCredentials, saveCredentials, getBiometricsCredentials } =
    useBiometrics();
  const scrollRef = useRef();
  const [index, setIndex] = useState(0);
  const [mobileNumber, setMobileNumber] = useState(null);
  const [password, setPassword] = useState(null);
  const [isFirstTimeLogin, setIsFirstTimeLogin] = useState(true);
  const [isDifferentUser, setIsDifferentUser] = useState(true);
  const [storedUsername, setStoredUsername] = useState(null);

  useEffect(() => {
    const checkRememberMe = async () => {
      try {
        const storedUsername = await AsyncStorage.getItem("@RememberMe");
        if (storedUsername) {
          setStoredUsername(storedUsername);
        } else {
          setStoredUsername(null);
        }
      } catch (error) {
        console.error(error);
      }
    };
    checkRememberMe();
  }, [index]);

  useEffect(() => {
    const checkFirstTime = async () => {
      try {
        const value = await AsyncStorage.getItem("@is-first-time-login");

        if (value) {
          setIsFirstTimeLogin(false);
        }
      } catch (error) {
        console.error(error);
      }
    };
    if (index === 0) {
      checkFirstTime();
    }
  }, [index]);

  useEffect(() => {
    const checkSameUser = async () => {
      try {
        const credentials = await getCredentials();
        if (credentials?.username === mobileNumber) {
          setIsDifferentUser(false);
        } else {
          setIsDifferentUser(true);
        }
      } catch (error) {
        console.error(error);
      }
    };
    checkSameUser();
  }, [index]);
  const [page, setPage] = useState(0);
  const scrollTo = (index) => {
    setPage(index);
    scrollRef?.current?.scrollTo &&
      scrollRef?.current.scrollTo({ x: index * width });
  };

  return (
    <>
      <Modal
        height={"100%"}
        isVisible={isVisible}
        onPressBackdrop={onPressBackdrop}
        onPressClose={() => {
          setIndex(0);
          onPressClose();
        }}
        showBackButton={page == 1 ? true : false}
        onPressBack={() => scrollTo(index - 1)}
        title={null}
      >
        <ScrollView
          ref={scrollRef}
          horizontal
          scrollEnabled={false}
          pagingEnabled={true}
          showsHorizontalScrollIndicator={false}
          bounces={false}
          scrollEventThrottle={16}
          onScroll={(e) => {
            const currentIndex = e.nativeEvent.contentOffset.x / width;
            setIndex(currentIndex > 1 ? 1 : Math.ceil(currentIndex));
          }}
        >
          <LoginToYourAccount
            onPressRegisterNow={onPressRegisterNow}
            storedUsername={storedUsername}
            onVerifyLoginSuccess={(mobileNumber, password) => {
              setMobileNumber(mobileNumber);
              setPassword(password);
              scrollTo(1);
            }}
            onChildClose={onChildClose}
            version={version}
          />
          <VerifyAccount
            index={index}
            mobileNumber={mobileNumber}
            password={password}
            onVerifyOtpSuccess={async () => {
              const currentBiometric = await getBiometricsCredentials();

              await saveCredentials(mobileNumber, password);
              if (
                isFirstTimeLogin ||
                isDifferentUser ||
                currentBiometric == null ||
                mobileNumber != currentBiometric
              ) {
                scrollTo(2);
                // setIndex(2);
              } else {
                onChildClose();
                // setIndex(0);

                onLoginSuccessful();
              }
            }}
          />
          <EnableBiometric
            index={index}
            mobileNumber={mobileNumber}
            password={password}
            onChildClose={() => {
              onChildClose();
              setIndex(2);
            }}
            onLoginSuccessful={onLoginSuccessful}
          />
        </ScrollView>
      </Modal>
    </>
  );
};
