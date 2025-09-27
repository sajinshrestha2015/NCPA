import React, { useState, useEffect } from "react";
import {
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
  StatusBar,
} from "react-native";
import PropTypes from "prop-types";
import { back, close, bg } from "../../assets";
import { styles } from "./HeaderInnerPage.styles";
import { ValidationModal } from "@metlife-one/validationmodal";
import { MetLifeButton } from "@metlife-one/button";
import { useAuth } from "@metlife-apac/react-hooks";
import { Login } from "@metlife-one/login";
import { Registration } from "@metlife-one/registration";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
import { useSelector } from "react-redux";

export const HeaderInnerPage = ({
  customStyle,
  title = "Title",
  showBackButton = true,
  showCloseButton = true,
  onPressBack = () => {},
  onPressClose = () => {},
  closeIcon,
  continueHandler = () => {},
  exitHandler = () => {},
  open = false, // added isOpen because NCPA360 team is using isOpen feature to open validation Modal
  backgroundImageSource = bg, // new prop for background image source
  onPressLoginRegister,
  showLoginButton = false,
  children,
}) => {
  // const [isOpen, setIsOpen] = useState(false);
  const { isLoggedIn, profile } = useAuth();
  const loginButton = !isLoggedIn && showLoginButton;
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [isOpen, setIsOpen] = useState(open); // idk why this component is updated in such a way where ValidationModal will never be open in any scenario
  const isAlreadyUser = useSelector((state) => state.dataVersion);

  const loginSuccessHandler = () => {};
  useEffect(() => {
    setIsOpen(open);
  }, [open]);
  const handleContinueBtn = () => {
    setIsOpen(false);
    continueHandler();
  };

  const handleExitBtn = () => {
    setIsOpen(false);
    exitHandler();
  };

  return (
    <>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      <View style={[customStyle]}>
        <ImageBackground // pass the backgroundImageSource prop to ImageBackground component
          style={[
            styles.container,
            loginButton && { height: 155, alignItems: "center" },
          ]}
          source={backgroundImageSource}
        >
          <View
            style={[
              styles.contentContainer,
              loginButton && {
                marginBottom: 10,

                width: "100%",
              },
            ]}
          >
            {showBackButton && (
              <TouchableOpacity
                testID="back-btn"
                accessibilityLabel="back-btn"
                style={styles.iconLeft}
                onPress={onPressBack}
              >
                <Image style={styles.icon} source={back} />
              </TouchableOpacity>
            )}
            <Text style={styles.title}>{title}</Text>

            {showCloseButton && (
              <TouchableOpacity
                testID="close-btn"
                accessibilityLabel="close-btn"
                style={styles.iconRight}
                onPress={onPressClose}
              >
                <Image
                  style={styles.icon}
                  source={closeIcon ? closeIcon : close}
                />
              </TouchableOpacity>
            )}
          </View>
          {loginButton && (
            <View style={styles.buttonLRContainer}>
              <MetLifeButton
                style={{ width: "98%" }}
                variant="primary-reverse"
                size="medium"
                text="Log In / Register"
                onPress={() => {
                  if (isAlreadyUser?.registededUser) {
                    setShowLoginModal(true);
                    return;
                  }

                  setShowRegisterModal(true);
                  // registrationAnalytics("homepageAction", profile);
                  xdmEdgeSendEvent({
                    eventType: "interactions", //views
                    cta: "Register",
                    currentPage: "home/registration/np one",
                    previousPage: "splash/np one",
                    profile: profile,
                    type: "other", //<other/download/exit>
                    errorMessage: undefined,
                    experienceObj: false,
                  });
                }}
              />
            </View>
          )}
        </ImageBackground>
      </View>
      <ValidationModal
        showModal={isOpen}
        clickHandler={handleContinueBtn}
        title="Are you sure you want to exit?"
        description="You will lose the data that you have entered."
        primaryButtonText="Continue"
        secondaryButtonText="Exit"
        onPrimaryButtonPress={handleContinueBtn}
        onSecondaryButtonPress={handleExitBtn}
      />
      {children}
      <Login
        onPressRegisterNow={() => {
          setShowLoginModal(false);
          setTimeout(() => {
            setShowRegisterModal(true);
          }, 500);
        }}
        onChildClose={() => setShowLoginModal(false)}
        isVisible={showLoginModal}
        onPressClose={() => setShowLoginModal(false)}
        onPressBackdrop={() => setShowLoginModal(false)}
        onLoginSuccessful={loginSuccessHandler}
      />
      <Registration
        isVisible={showRegisterModal}
        onPressClose={() => setShowRegisterModal(false)}
        onPressBackdrop={() => setShowRegisterModal(false)}
        onChildClose={() => setShowRegisterModal(false)}
        onPressLogin={() => {
          setShowRegisterModal(false);
          setTimeout(() => {
            setShowLoginModal(true);
          }, 500);
        }}
        onPressRegister={() => {
          setShowRegisterModal(false);
          setTimeout(() => {
            setShowRegisterModal(true);
          }, 500);
        }}
      />
    </>
  );
};

HeaderInnerPage.propTypes = {
  title: PropTypes.string,
  showBackButton: PropTypes.bool,
  showCloseButton: PropTypes.bool,
  onPressBack: PropTypes.func,
  onPressClose: PropTypes.func,
  backgroundImageSource: PropTypes.any, // add prop type for backgroundImageSource
};
