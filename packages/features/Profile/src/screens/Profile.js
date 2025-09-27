import React, { useState } from "react";
import { HeaderInnerPage } from "@metlife-one/header";
import ProfilePreLogin from "./ProfilePreLogin";
import UserProfile from "./UserProfile";
import { View } from "react-native";
import { useAuth } from "@metlife-apac/react-hooks";
import { TandC, PrivacyStatement } from "@metlife-one/termsandcondition";
import { Login } from "@metlife-one/login";
import { Registration } from "@metlife-one/registration";
import { useSelector } from "react-redux";
const Profile = ({ navigation }) => {
  const { isLoggedIn } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const isAlreadyUser = useSelector((state) => state.dataVersion);

  const termsAndConditionsHandler = () => {
    navigation.navigate("TermsAndPrivacy", {
      title: "Terms and Conditions",
      body: <TandC />,
    });
  };
  const privacyStatementHandler = () => {
    navigation.navigate("TermsAndPrivacy", {
      title: "Privacy Statement",
      body: <PrivacyStatement />,
    });
  };

  return (
    <>
      <View style={{ flex: 1 }}>
        <HeaderInnerPage
          title="Profile"
          onPressBack={() => {
            navigation.goBack();
          }}
          showCloseButton={false}
        />

        {!isLoggedIn ? (
          <ProfilePreLogin
            onTermsConditons={termsAndConditionsHandler}
            onPrivacy={privacyStatementHandler}
            onPressRegister={() => setShowRegisterModal(true)}
            onPressLogin={() => {
              if (isAlreadyUser?.registededUser) {
                setShowLoginModal(true);
              } else {
                setShowRegisterModal(true);
              }
            }}
          />
        ) : (
          <UserProfile
            navigation={navigation}
            onTermsConditons={termsAndConditionsHandler}
            onPrivacy={privacyStatementHandler}
          />
        )}
        <Login
          isVisible={showLoginModal}
          onPressRegisterNow={() => {
            setShowLoginModal(false);
            setTimeout(() => {
              setShowRegisterModal(true);
            }, 500);
          }}
          onPressClose={() => setShowLoginModal(false)}
          onPressBackdrop={() => setShowLoginModal(false)}
          onChildClose={() => setShowLoginModal(false)}
          onLoginSuccessful={() => navigation.navigate("Home")}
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
      </View>
    </>
  );
};

export { Profile };
