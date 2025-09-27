import React, { useState, useRef, useEffect } from "react";
import { Dimensions, ScrollView, View } from "react-native";
import { Modal } from "@metlife-one/modal";
import { ToastPopup } from "@metlife-one/toastpopup";
// import { DoYouOwnMetlifePolicy } from "./DoYouOwnMetlifePolicy/DoYouOwnMetlifePolicy";
import { EnterPolicyNumber } from "./EnterPolicyNumber/EnterPolicyNumber";
import { EnterMobileNumber } from "./EnterMobileNumber/EnterMobileNumber";
import { VerifyAccount } from "./VerifyAccount/VerifyAccount";
import { EnterNewPassword } from "./EnterNewPassword/EnterNewPassword";
import { UpdateMobileNumber } from "./UpdateMobileNumber/UpdateMobileNumber";
import { ValidationModal } from "@metlife-one/validationmodal/src";
import { useBiometrics } from "@metlife-apac/react-hooks";
import { DoYouOwnMetlifePolicy } from "@metlife-one/registration/src/screens/DoYouOwnMetlifePolicy/DoYouOwnMetlifePolicy";

const { width } = Dimensions.get("window");

export const ForgotPassword = ({
  isVisible,
  onPressClose,
  onPressBackdrop,
  onChildClose,
  onPressBack,
}) => {
  const { getCredentials, saveCredentials, disableBiometrics } =
    useBiometrics();

  const scrollRef = useRef();
  const [index, setIndex] = useState(0);
  const [details, setDetails] = useState({
    isCustomer: false,
    policyNumber: null,
    mobileNumber: null,
    password: null,
    transactionID: null,
  });
  const [exitPropmtShow, setExitPropmtShow] = useState(false);
  const [page, setPage] = useState(0);
  const scrollTo = (index) => {
    setPage(index);
    scrollRef?.current?.scrollTo &&
      scrollRef?.current.scrollTo({ x: index * width });
  };

  const ForgetPasswordModalClose = () => {
    //only if screen is "Enter Your New Password"
    if (index === 3) {
      setExitPropmtShow(true);
      return;
    }
    setIndex(0);
    onPressClose();
  };

  const exitPromptContinueHandler = () => {
    //after exiting
    setIndex(0);
    setExitPropmtShow(false);
    onPressClose();
  };

  return (
    <>
      <Modal
        height={"100%"}
        isVisible={isVisible}
        showBackButton={!(index == 0 || page == 3) ? true : false}
        onPressClose={ForgetPasswordModalClose}
        onPressBackdrop={onPressBackdrop}
        title="Forgot Password"
        onPressBack={() => {
          if (index != 0) {
            scrollTo(page - 1);
          } else {
            setIndex(0);
            onPressBack();
          }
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
          scrollEnabled={false} //TODO: Please set to false after done integrating API
          pagingEnabled={true}
          showsHorizontalScrollIndicator={false}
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
              // onPressLogin();
            }}
          />
          {details.isCustomer ? (
            <EnterPolicyNumber
              onVerifyPolicySuccess={(data) => {
                scrollTo(2);
                setDetails({ ...data, isCustomer: true });
              }}
            />
          ) : (
            <EnterMobileNumber
              onVerifyMobileSuccess={(data) => {
                scrollTo(2);
                setDetails({ ...data, isCustomer: false });
              }}
            />
          )}
          <VerifyAccount
            index={index}
            mobileNumber={details.mobileNumber}
            details={details}
            onChildClose={onChildClose}
            onVerifyOtpSuccess={({ transactionId }) => {
              setDetails((prev) => ({ ...prev, transactionId }));
              scrollTo(3);
            }}
          />
          <EnterNewPassword
            details={details}
            onChildClose={onChildClose}
            onSuccessCreatePassword={async (password) => {
              try {
                const { username } = await getCredentials();

                if (username === details.mobileNumber) {
                  await disableBiometrics();
                  await saveCredentials(username, password);
                }
              } catch (error) {
                console.error(error);
              }
              setDetails((prev) => ({ ...prev, password }));
              onChildClose();
              // scrollTo(4);
            }}
          />
          <UpdateMobileNumber onChildClose={onChildClose} />

          {/* Exit Prompt */}
          <ValidationModal
            showModal={exitPropmtShow}
            clickHandler={() => {
              setExitPropmtShow(false);
            }}
            title="Are you sure you want to exit?"
            primaryButtonText="Continue to Enter"
            secondaryButtonText="Exit Form"
            onSecondaryButtonPress={exitPromptContinueHandler}
            onPrimaryButtonPress={() => {
              setExitPropmtShow(false);
            }}
          />
        </ScrollView>
      </Modal>
    </>
  );
};
