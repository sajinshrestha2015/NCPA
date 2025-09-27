import React, { useState, useRef, useEffect } from "react";
import { Dimensions, Keyboard, ScrollView, View } from "react-native";
import { Modal } from "@metlife-one/modal";
import { ToastPopup } from "@metlife-one/toastpopup";
import { DoYouOwnMetlifePolicy } from "./DoYouOwnMetlifePolicy/DoYouOwnMetlifePolicy";
import { AccountRegistration } from "./AccountRegistration/AccountRegistration";
import { EnterPolicyNumber } from "./EnterPolicyNumber/EnterPolicyNumber";
import { EnterMobileNumber } from "./EnterMobileNumber/EnterMobileNumber";
import { VerifyAccount } from "./VerifyAccount/VerifyAccount";
import { CreateYourPassword } from "./CreateYourPassword/CreateYourPassword";
import { EnableBiometric } from "./EnableBiometric/EnableBiometric";
import { UpdateMobileNumber } from "./UpdateMobileNumber/UpdateMobileNumber";
import { useNavigation } from "@react-navigation/native";
import { useKeyboardCheck } from "@metlife-apac/react-hooks/useKeboardCheck";
const { width } = Dimensions.get("window");

export const Registration = ({
  isVisible,
  onPressClose,
  onPressBackdrop,
  onChildClose,
  onPressLogin,
  onPressRegister,
}) => {
  const navigation = useNavigation();
  const scrollRef = useRef();
  const { isKeyboardVisible } = useKeyboardCheck();
  const [index, setIndex] = useState(0);

  const [details, setDetails] = useState({
    isCustomer: false,
    policyNumber: null,
    mobileNumber: null,
    password: null,
    enteredName: null,
    transactionId: null,
    user_exist: false,
  });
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
        title="Register New Account"
        isVisible={isVisible}
        showBackButton={!(index == 0 || page == 3) ? true : false}
        onPressBack={() => {
          scrollTo(page - 1);
          if (isKeyboardVisible) {
            Keyboard.dismiss();
          }
        }}
        onPressBackdrop={onPressBackdrop}
        onPressClose={() => {
          setIndex(0);
          onPressClose();
        }}
      >
        <View
          style={{
            position: "absolute",
            top: -100,
            width: Dimensions.get("window").width,
          }}
        >
          <ToastPopup />
        </View>
        <ScrollView
          ref={scrollRef}
          horizontal
          scrollEnabled={false}
          pagingEnabled={true}
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="always"
          bounces={false}
          scrollEventThrottle={16}
          onScroll={(e) => {
            const currentIndex = e.nativeEvent.contentOffset.x / width;
            setIndex(currentIndex > 2 ? 2 : Math.ceil(currentIndex));
          }}
        >
          <DoYouOwnMetlifePolicy
            onPressYes={() => {
              setDetails((prev) => ({ ...prev, isCustomer: true }));
              scrollTo(1);
            }}
            onPressNo={() => {
              setDetails((prev) => ({ ...prev, isCustomer: false }));
              scrollTo(1);
            }}
            isActiveView={index === 0 ? true : false}
            onPressLogin={() => {
              setIndex(0);
              onPressClose();
              onPressLogin();
            }}
          />

          {details.isCustomer ? (
            <EnterPolicyNumber
              onVerifyPolicySuccess={({
                isCustomer,
                mobileNumber,
                policyNumber,
                transactionId,
              }) => {
                scrollTo(2);
                setDetails((prev) => ({
                  ...prev,
                  isCustomer,
                  mobileNumber,
                  policyNumber,
                  transactionId,
                }));
              }}
              isActiveView={
                index === 1 && details.isCustomer === true ? true : false
              }
            />
          ) : (
            <EnterMobileNumber
              onVerifyMobileSuccess={(
                { isCustomer, mobileNumber, name, transactionId },
                reset
              ) => {
                scrollTo(2);
                setDetails((prev) => ({
                  ...prev,
                  isCustomer,
                  mobileNumber,
                  enteredName: name,
                  transactionId,
                }));
              }}
              isActiveView={
                index === 1 && details.isCustomer === false ? true : false
              }
            />
          )}
          <VerifyAccount
            index={index}
            details={details}
            onChildClose={onChildClose}
            isActiveView={index === 2 ? true : false}
            onVerifyOtpSuccess={({ transactionId, user_exist, mobile }) => {
              scrollTo(3);
              setDetails((prev) => ({
                ...prev,
                transactionId,
                user_exist,
                mobileNumber: mobile,
              }));
            }}
          />
          {details?.user_exist ? (
            <AccountRegistration
              details={details}
              onPressRegister={onPressRegister}
              onPressLogin={() => {
                setIndex(0);
                onPressClose();
                onPressLogin();
              }}
            />
          ) : (
            <CreateYourPassword
              details={details}
              onSuccessCreatePassword={(password, mobileNumber) => {
                setDetails((prev) => ({ ...prev, password, mobileNumber }));
                // scrollTo(4);
                onChildClose();

                navigation.navigate("RegistrationSuccess");
              }}
              isActiveView={index === 3 ? true : false}
            />
          )}
          <EnableBiometric
            onChildClose={onChildClose}
            details={details}
            isActiveView={index === 4 ? true : false}
          />
          <UpdateMobileNumber onChildClose={onChildClose} />
        </ScrollView>
      </Modal>
    </>
  );
};
