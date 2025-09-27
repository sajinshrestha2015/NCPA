import React, { useState, useRef } from "react";
import { View, Text, Image, Linking, Animated } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import { BoxContainer } from "@metlife-one/boxcontainer";
import { BottomContainer } from "@metlife-one/bottomcontainer";
import { InsuranceWidget } from "@metlife-one/insuranceplans";
import { AnimatedHeader } from "@metlife-one/animatedheader";
import { useAuth } from "@metlife-apac/react-hooks";

import { Login } from "@metlife-one/login";
import { Registration } from "@metlife-one/registration";
import { Onboarding1, Lock } from "../../../assets/index";
import style from "./InternationalDoctorInit.styles";

const InternationalDoctorInit = ({ navigation }) => {
  const [showModal, setShowModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const scrolling = useRef(new Animated.Value(0)).current;
  const actions = useDispatch();
  const store = useSelector((state) => {
    return {
      internationalDoctor: state?.internationalDoctor,
    };
  });
  const isAlreadyUser = useSelector((state) => state.dataVersion);

  const isFirstTimeAccess = store?.internationalDoctor?.isFirstTimeAccess;

  const { profile, isLoggedIn } = useAuth();

  const notEligibile =
    isLoggedIn &&
    profile?.healthSubscriptionLevel?.toUpperCase() !== "PREMIUM" &&
    profile?.healthSubscriptionLevel?.toUpperCase() !== "DIAMOND" &&
    profile?.healthSubscriptionLevel?.toUpperCase() !== "PREMIUM_PLUS";

  const eligibleText = !isLoggedIn
    ? "Only eligible for policy owner"
    : "Only eligible for policy holder with coverage above NRs. 10,00,000 and NRs. 5,000 Health Premium";

  let phoneNumber = profile?.contactUs?.phoneNumber
    ? `tel:${profile?.contactUs?.phoneNumber}`
    : "tel:+97715970100";

  const handleOnboardingNavigation = () => {
    if (isFirstTimeAccess === true) {
      navigation.navigate("InternationalDoctorOnboarding");
    } else {
      navigation.navigate("InternationalDoctor");
    }
  };

  const buttonGroups = notEligibile
    ? [
        {
          title: "Call My Agent",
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
            } else {
              setShowRegisterModal(true);
            }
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
        <Image style={{ width: "100%" }} source={Onboarding1} />

        <View style={style.blueContainer}>
          <Text style={style.blueContainerText}>
            Get a consultation from{"\n"}doctors across borders
          </Text>
        </View>

        <View style={style.shadedContainer}>
          <Image style={style.lockIcon} resizeMode="contain" source={Lock} />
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

        <View style={{ paddingTop: wp(2) }}>
          <InsuranceWidget
            showTitle={false}
            clickHandler={() => navigation.navigate("InsurancePlans")}
          />
        </View>

        <BoxContainer
          onTouchableTextPress={() =>
            navigation.navigate("ContactDetails", {
              initiatedScreen: "Doctor Across Borders",
            })
          }
        />
      </Animated.ScrollView>
      <BottomContainer buttonGroups={buttonGroups} />

      <AnimatedHeader
        gradientHeaderTitle="Doctor Across Borders"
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

export default InternationalDoctorInit;
