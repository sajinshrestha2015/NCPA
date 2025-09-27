import React, { useEffect, useState } from "react";
import { View, ScrollView, Text, Image, Pressable } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

import { HeaderWithGradient } from "@metlife-one/headerwithgradient";
import { BottomContainer } from "@metlife-one/bottomcontainer";
import { Login } from "@metlife-one/login";
import { Registration } from "@metlife-one/registration";
import { useAuth } from "@metlife-apac/react-hooks";

import { lock } from "./assets";
import { Onboarding1 } from "../../../assets";
import style from "./HomeMedicineDeliveryInit.styles";
import { trackState } from "@metlife-one/adobeanalytics";
import { xdmEdgeSendEvent } from "@metlife-one/helper";

const HomeMedicineDeliveryInit = ({ navigation }) => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const { profile, isLoggedIn } = useAuth();
  const actions = useDispatch();
  const store = useSelector((state) => {
    return {
      homeMedicineDelivery: state?.homeMedicineDelivery,
    };
  });
  const isAlreadyUser = useSelector((state) => state.dataVersion);

  const isFirstTimeAccess = store?.homeMedicineDelivery?.isFirstTimeAccess;

  const buttonGroups = [
    // {
    //   title: "Register",
    //   onPress: () => {

    //     xdmEdgeSendEvent({
    //       eventType: "interactions", //views
    //       cta: "Register",
    //       type: "other",
    //       currentPage: "home/home medicine delivery/np one",
    //       previousPage: "home/dashboard/np one",
    //       profile: profile,
    //     });
    //     setShowRegisterModal(true);
    //   },
    //   primary: false,
    // },
    {
      title: "Login / Register",
      onPress: () => {
        if (isAlreadyUser?.registededUser) {
          xdmEdgeSendEvent({
            eventType: "interactions", //views
            cta: "Login",
            type: "other",
            currentPage: "home/home medicine delivery/np one",
            previousPage: "home/dashboard/np one",
            profile: profile,
          });
          setShowLoginModal(true);
        } else {
          xdmEdgeSendEvent({
            eventType: "interactions", //views
            cta: "Register",
            type: "other",
            currentPage: "home/home medicine delivery/np one",
            previousPage: "home/dashboard/np one",
            profile: profile,
          });
          setShowRegisterModal(true);
        }
      },
      primary: true,
    },
  ];

  const handleLoginSuccessful = async () => {
    navigation.navigate(
      isFirstTimeAccess
        ? "HomeMedicineDeliveryOnboarding"
        : "MedicineDeliveryDashboard"
    );
  };

  useEffect(() => {
    xdmEdgeSendEvent({
      eventType: "views", //views
      currentPage: "home/home medicine delivery/np one",
      previousPage: "home/dashboard/np one",
      profile: profile,
    });
  }, []);

  return (
    <View style={style.container}>
      <ScrollView style={{ flex: 1 }}>
        <Image style={style.imgContainer} source={Onboarding1} />
        <HeaderWithGradient
          title="Home Medicine Delivery"
          onBackButtonPress={() => {
            if (navigation.canGoBack()) {
              navigation.goBack();
              return;
            }
            navigation.navigate("BottomNavigator", {
              screen: "360Health",
            });
            return false;
          }}
        />

        <View style={style.blueContainer}>
          <Text style={style.blueContainerText}>
            Have your medication{"\n"}delivered to your doorstep
          </Text>
          <Text style={style.blueContainerSubText}>
            Skip the travel to the store and have {"\n"}medicines delivered to
            your door.
          </Text>
        </View>

        <View style={style.viewWrap}>
          <View style={style.row}>
            <View style={style.LockView}>
              <Image
                resizeMode="contain"
                source={lock}
                style={style.lockIcon}
              />
            </View>
            <View>
              <Text style={style.onlyEligibleText}>
                Home Medicine Delivery and more features{"\n"} on 360Health are
                available to registered and logged-in users.
              </Text>
              <Pressable
                onPress={() => navigation.navigate("Health360Details")}
                style={{
                  marginLeft: wp(3),
                  marginTop: hp(1.4),
                  alignSelf: "flex-start",
                  borderWidth: 1.5,
                  borderColor: "#fff",
                  paddingVertical: hp(0.8),
                  paddingHorizontal: hp(1.5),
                  borderRadius: hp(1),
                }}
              >
                <Text
                  style={{
                    color: "#fff",
                    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
                    fontSize: hp(1.6),
                  }}
                >
                  View Features
                </Text>
              </Pressable>
            </View>
          </View>
          {/* <Pressable
            style={{
              borderWidth: 1,
              borderColor: "white",
              padding: 6,
              paddingHorizontal: 10,
              borderRadius: 6,
              alignSelf: "flex-start",
            }}
          >
            <Text style={[style.onlyEligibleText, { marginLeft: 0 }]}>
              View Feature
            </Text>
          </Pressable> */}
        </View>
      </ScrollView>
      <View style={{ justifyContent: "flex-end" }}>
        <BottomContainer
          customContainerStyle={{
            marginTop: 0,
            paddingTop: wp(7),
          }}
          buttonGroups={buttonGroups}
          styleBtn={{ marginVertical: 0 }}
        />
      </View>
      <Login
        isVisible={showLoginModal}
        onPressClose={() => setShowLoginModal(false)}
        onPressBackdrop={() => setShowLoginModal(false)}
        onLoginSuccessful={handleLoginSuccessful}
        onPressRegisterNow={() => {
          setShowLoginModal(false);
          setTimeout(() => {
            setShowRegisterModal(true);
          }, 500);
        }}
        onChildClose={() => setShowLoginModal(false)}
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

export default HomeMedicineDeliveryInit;
