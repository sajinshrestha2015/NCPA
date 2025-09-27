import React, { useEffect, useRef, useState } from "react";
import { View, Text, Image, Animated, Linking } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { InsuranceWidget } from "@metlife-one/insuranceplans";
import { AnimatedHeader } from "@metlife-one/animatedheader";
// import HelpfulResources from "./HelpfulResources";
import { BottomContainer } from "@metlife-one/bottomcontainer";
import { BoxContainer } from "@metlife-one/boxcontainer";
import { Login } from "@metlife-one/login";
import { Registration } from "@metlife-one/registration";
import { useAuth } from "@metlife-apac/react-hooks";
import { Onboarding1, lockIcon } from "../../../assets";
import { styles } from "./EligibilityCheck.styles";
import { xdmEdgeSendEvent } from "@metlife-one/helper";

// import { Button } from "@metlife-one/button/src";
// import { Context } from "../../options/context";
// import { isEmpty } from "@metlife-one-nepal/validators";
// import { AmbulanceServices } from "@metlife-one/ambulanceservices/src";
// import { Dashboard } from "@metlife-one/dashboard/src/screens";

const EligibilityCheck = ({ navigation }) => {
  const [showModal, setShowModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const scrolling = useRef(new Animated.Value(0)).current;
  const isAlreadyUser = useSelector((state) => state.dataVersion);
  const actions = useDispatch();
  const store = useSelector((state) => {
    return {
      teleDoctor: state.teleDoctor,
      dataVersion: state.dataVersion,
    };
  });

  const isFirstTimeAccess = store?.teleDoctor?.isFirstTimeAccess;

  const { profile, isLoggedIn } = useAuth();

  const notEligibile =
    // profile?.healthSubscriptionLevel?.toUpperCase() == "STANDARD" ||
    profile?.healthSubscriptionLevel?.toUpperCase() === "BASIC";

  const eligibleText =
    profile?.healthSubscriptionLevel?.toUpperCase() === "BASIC"
      ? "Only eligible for policy holder with coverage above NRs. 7,00,000 and NRs. 3,000 Health Premium"
      : "Only eligible for policy owner";

  const handleOnboardingNavigation = () => {
    if (isFirstTimeAccess === true) {
      navigation.navigate("TeleDoctorOnboarding");
    } else {
      navigation.navigate("TeleDoctor");
    }
  };

  let phoneNumber = profile?.contactUs?.phoneNumber
    ? `tel:${profile?.contactUs?.phoneNumber}`
    : "tel:+97715970100";

  const buttonGroups = notEligibile
    ? [
        {
          title: "Call My Agent",
          // onPress: () => Linking.openURL(phoneNumber),
          onPress: () => {
            const data = {
              eventType: "interactions", //views
              currentPage: "home/tele doc/np one",
              previousPage: "home/360Health/np one",
              profile: profile,
              cta: "Call My Agent",
              type: "other",
            };
            xdmEdgeSendEvent(data);
            if (phoneNumber) {
              Linking.openURL(phoneNumber);
            } else {
              navigation.navigate("ContactDetails", {
                initiatedScreen: "General Doctor Tele-consultation",
              });
            }
          },
          primary: true,
        },
      ]
    : [
        // {
        //   title: "Register",
        //   onPress: () => setShowRegisterModal(true),
        //   primary: false,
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
          // customTextStyle: { color: assets.white },
          primary: true,
        },
      ];

  const handleLoginSuccessful = () => {
    if (!notEligibile) {
      handleOnboardingNavigation();
    }
  };
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "home/tele doc/np one",
      previousPage: "home/360Health/np one",
      profile: profile,
    };
    xdmEdgeSendEvent(data);
  }, []);

  return (
    <View style={styles.container}>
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
        <View style={styles.blueContainer}>
          <Text style={styles.blueContainerText}>
            {" "}
            Speak to a general{"\n"}physician from home
          </Text>

          <Text style={styles.blueContainerTextDetail}>
            Tele-Consultation is now available at your{"\n"}convenience to offer
            instant access to quality{"\n"} care from home.
          </Text>
        </View>
        <View style={styles.shadedContainer}>
          <Image
            style={styles.lockIcon}
            resizeMode="contain"
            source={lockIcon}
          />
          <Text style={styles.onlyEligibleText}>{eligibleText}</Text>
        </View>
        <View style={styles.eligibleUserContainer}>
          <View style={{ flex: 1 }}>
            <Text style={styles.eligibleText}>Who is Eligible</Text>
            <Text style={styles.eligibleDetail}>
              Policyholder with Face Amount above NRs. 7,00,000 and NRs. 3,000
              Health Premium are eligible for this feature.
            </Text>
          </View>
          <Text
            onPress={() => navigation.navigate("InsurancePlans")}
            style={styles.seeAllText}
          >
            See all
          </Text>
        </View>

        <InsuranceWidget
          showTitle={false}
          clickHandler={() => navigation.navigate("InsurancePlans")}
        />
        {/* <HelpfulResources /> */}
        <BoxContainer
          onTouchableTextPress={() => {
            const data = {
              eventType: "interactions", //views
              currentPage: "home/tele doc/np one",
              previousPage: "home/360Health/np one",
              profile: profile,
              cta: "Talk to Our Agent",
              type: "other",
            };
            xdmEdgeSendEvent(data);
            navigation.navigate("ContactDetails", {
              initiatedScreen: "General Doctor Tele-consultation",
            });
          }}
        />
      </Animated.ScrollView>
      <BottomContainer buttonGroups={buttonGroups} />

      <AnimatedHeader
        gradientHeaderTitle="General Doctor Tele-Consultation"
        scrolling={scrolling}
        styleTitleTxt={{ fontSize: 13 }}
        onBackPress={() => {
          if (navigation.canGoBack()) {
            navigation.goBack();
            return;
          }
          navigation.navigate("360Health");

          return false;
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
    </View>
  );
};

export default EligibilityCheck;
