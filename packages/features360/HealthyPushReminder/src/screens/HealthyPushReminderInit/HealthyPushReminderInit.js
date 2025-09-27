import React, { useState } from "react";
import { View, ScrollView, Text, Image, Alert } from "react-native";
import { useSelector, useDispatch } from "react-redux";

import { Group35648, lock } from "./assets";
import style from "./HealthyPushReminderInit.styles";

import { HeaderWithGradient } from "@metlife-one/headerwithgradient";
import { BottomContainer } from "@metlife-one/bottomcontainer";
import { Login } from "@metlife-one/login";
import { Registration } from "@metlife-one/registration";
import { useAuth } from "@metlife-apac/react-hooks";

const HealthyPushReminderInit = ({ navigation }) => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const isAlreadyUser = useSelector((state) => state.dataVersion);

  const { isLoggedIn } = useAuth();
  const actions = useDispatch();
  const store = useSelector((state) => {
    return {
      homeMedicineDelivery: state?.homeMedicineDelivery,
    };
  });

  const isFirstTimeAccess = store?.homeMedicineDelivery?.isFirstTimeAccess;

  const buttonGroups = [
    // {
    //   title: "Register",
    //   onPress: () => setShowRegisterModal(true),
    //   primary: false,
    // },
    {
      title: "Login / Register",
      onPress: () => {
        if (isAlreadyUser?.registededUser) {
          setShowLoginModal(true);
        } else {
          setShowRegisterModal(true);
        }
      },
      primary: true,
    },
  ];

  const handleLoginSuccessful = async () => {
    navigation.navigate("HealthyPushReminderList");
  };

  return (
    <View style={style.container}>
      <ScrollView style={{ flex: 1 }}>
        <Image style={style.imgContainer} source={Group35648} />
        <HeaderWithGradient
          title="Healthy Push Reminder"
          onBackButtonPress={() => {
            if (navigation.canGoBack()) {
              navigation.goBack();
              return;
            }
            navigation.navigate("BottomNavigator", {
              screen: "Home",
            });
            return false;
          }}
        />

        <View style={style.blueContainer}>
          <Text style={style.blueContainerText}>
            Turn healthy habits into a {"\n"}consistent routine
          </Text>
          <Text style={style.blueContainerSubText}>
            Enjoy a seamless experience in all phases of{"\n"}your well-being,
            including mental, physical,{"\n"}social, and financial health.
          </Text>
          <Text style={style.blueContainerSubText}>
            To respect your privacy, the data associated{"\n"}with reminders
            will be stored only on this{"\n"}device; MetLife will not store or
            have access to{"\n"}such data.
          </Text>
        </View>

        <View style={style.viewWrap}>
          <View style={style.LockView}>
            <Image resizeMode="contain" source={lock} style={style.lockIcon} />
          </View>
          <Text style={style.onlyEligibleText}>
            You need to register and login to enjoy this feature.
          </Text>
        </View>
      </ScrollView>
      <View style={{ justifyContent: "flex-end" }}>
        <BottomContainer
          customContainerStyle={{
            marginTop: 0,
            paddingTop: 20,
          }}
          styleBtn={{
            marginVertical: 0,
          }}
          buttonGroups={buttonGroups}
        />
      </View>

      <Login
        isVisible={showLoginModal}
        onPressClose={() => setShowLoginModal(false)}
        onPressBackdrop={() => setShowLoginModal(false)}
        onPressRegisterNow={() => {
          setShowLoginModal(false);
          setTimeout(() => {
            setShowRegisterModal(true);
          }, 500);
        }}
        onChildClose={() => setShowLoginModal(false)}
        onLoginSuccessful={handleLoginSuccessful}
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
  );
};

export default HealthyPushReminderInit;
