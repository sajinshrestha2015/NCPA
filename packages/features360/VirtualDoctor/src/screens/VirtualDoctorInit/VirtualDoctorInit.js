import React, { useState, useRef } from "react";
import { View, ScrollView, Text, Image, Animated, Linking } from "react-native";
import { AnimatedHeader } from "@metlife-one/animatedheader";
import { ProductCard } from "@metlife-one/productcard";
import { BoxContainer } from "@metlife-one/boxcontainer";
import { BottomContainer } from "@metlife-one/bottomcontainer";
import { InsuranceWidget } from "@metlife-one/insuranceplans";
import * as assets from "@metlife-one/assets";
import style from "./VirtualDoctorInit.styles";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import { lock } from "./assets";
import { Onboarding1 } from "../../../assets";
import { useAuth } from "@metlife-apac/react-hooks";
import { useDispatch, useSelector } from "react-redux";

import { Login } from "@metlife-one/login";
import { Registration } from "@metlife-one/registration";

const VirtualDoctorInit = ({ navigation }) => {
  const [showModal, setShowModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const scrolling = useRef(new Animated.Value(0)).current;
  const isAlreadyUser = useSelector((state) => state.dataVersion);
  const actions = useDispatch();
  const store = useSelector((state) => {
    return {
      internationalDoctor: state?.internationalDoctor,
    };
  });

  const isFirstTimeAccess = store?.internationalDoctor?.isFirstTimeAccess;

  const { profile, isLoggedIn } = useAuth();

  const notEligibile =
    isLoggedIn &&
    profile?.healthSubscriptionLevel.toUpperCase() !== "PREMIUM" &&
    profile?.healthSubscriptionLevel.toUpperCase() !== "DIAMOND" &&
    profile?.healthSubscriptionLevel?.toUpperCase() !== "PREMIUM_PLUS";

  const eligibleText = !isLoggedIn
    ? "Only eligible for policy owner"
    : "Only eligible for policy holder with coverage above NRs. 10,00,000 and NRs. 5,000 Health Premium";

  let phoneNumber = profile?.contactUs?.phoneNumber
    ? `tel:${profile?.contactUs?.phoneNumber}`
    : "tel:+97715970100";

  const handleOnboardingNavigation = () => {
    if (isFirstTimeAccess === true) {
      navigation.navigate("VirtualDoctorOnboarding");
    } else {
      navigation.navigate("VirtualDoctorAccess");
    }
  };

  const buttonGroups = notEligibile
    ? [
        {
          title: "Talk to Our Agent",
          onPress: () => Linking.openURL(phoneNumber),
          primary: true,
        },
      ]
    : [
        // {
        //   title: "Register",
        //   onPress: () => setShowRegisterModal(true),
        // },
        {
          title: "Login / Register",
          onPress: () => {
            if (isAlreadyUser?.registededUser) {
              setShowModal(true);
              return;
            }
            setShowRegisterModal(true);
          },
          primary: true,
        },
      ];

  const handleLoginSuccessful = () => {
    if (!notEligibile) {
      handleOnboardingNavigation();
    }
  };

  return (
    <View style={style.container}>
      <Animated.ScrollView
        onScroll={Animated.event(
          [
            {
              nativeEvent: {
                contentOffset: {
                  y: scrolling,
                },
              },
            },
          ],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        style={{ flex: 1 }}
      >
        <Image style={style.imgContainer} source={Onboarding1} />
        <View style={style.blueContainer}>
          <Text style={style.blueContainerText}>
            Consult a specialist doctor{"\n"}from home
          </Text>
          <Text style={style.blueContainerSubText}>
            Skip the queue and receive a consultation{"\n"}from a
            locally-licensed doctor on demand.
          </Text>
        </View>
        <View style={style.shadedContainer}>
          <Image style={style.lockIcon} resizeMode="contain" source={lock} />
          <Text style={style.onlyEligibleText}>{eligibleText}</Text>
        </View>
        <View style={style.eligibleUserContainer}>
          <View style={style.container}>
            <Text style={style.eligibleText}>Who is Eligible</Text>
            <Text style={style.eligibleDetail}>
              Policyholder with Face Amount above NRs. 10,00,000 and NRs. 5,000
              Health Premium are eligible for this feature.
            </Text>
          </View>
          <Text
            onPress={() => navigation.navigate("InsurancePlans")}
            style={style.seeAllText}
          >
            See all
          </Text>
        </View>

        <InsuranceWidget
          showTitle={false}
          clickHandler={() => navigation.navigate("InsurancePlans")}
        />

        <BoxContainer
          onTouchableTextPress={() =>
            navigation.navigate("ContactDetails", {
              initiatedScreen: "Specialist Clinic Online",
            })
          }
        />
      </Animated.ScrollView>
      <BottomContainer buttonGroups={buttonGroups} />
      <AnimatedHeader
        gradientHeaderTitle="Specialist Clinic Online"
        scrolling={scrolling}
        onBackPress={() => {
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
      <Registration
        isVisible={showRegisterModal}
        onPressClose={() => setShowRegisterModal(false)}
        onPressBackdrop={() => setShowRegisterModal(false)}
        onChildClose={() => setShowRegisterModal(false)}
        onPressLogin={() => {
          setShowRegisterModal(false);
          setTimeout(() => {
            setShowModal(true);
          }, 500);
        }}
        onPressRegister={() => {
          setShowRegisterModal(false);
          setTimeout(() => {
            setShowRegisterModal(true);
          }, 500);
        }}
      />
      <Login
        isVisible={showModal}
        onPressClose={() => setShowModal(false)}
        onPressBackdrop={() => setShowModal(false)}
        onPressRegisterNow={() => {
          setShowModal(false);
          setTimeout(() => {
            setShowRegisterModal(true);
          }, 500);
        }}
        onChildClose={() => setShowModal(false)}
        onLoginSuccessful={handleLoginSuccessful}
      />
    </View>
  );
};

export default VirtualDoctorInit;
