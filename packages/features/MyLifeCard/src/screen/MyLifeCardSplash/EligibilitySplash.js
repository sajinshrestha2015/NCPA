import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
} from "react-native";
import { Login } from "@metlife-one/login";
import { Registration } from "@metlife-one/registration";
import { HeaderInnerPageGradient } from "@metlife-one/header";
import { TextIconCardWithCTABorder } from "@metlife-one/cards";
import { MetLifeButton } from "@metlife-one/button";
import { CardCarousel } from "../../components/CardCarousel/CardCarousel";
import { lifecardSplash } from "../../../assets/images";
import { lock } from "../../../assets/icons";
import { data } from "../../../data";
import { styles } from "./EligibilitySplash.styles";
import { useAuth } from "@metlife-apac/react-hooks";
import { leadGenAnalytics } from "@metlife-one/adobeanalytics";
import { useDispatch, useSelector } from "react-redux";
import { COLORS } from "@metlife-one/colors";

export const EligibilitySplash = ({
  navigation,
  isLoggedIn = false,
  isPolicyHolder = false,
}) => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const profile = useAuth();
  const isAlreadyUser = useSelector((state) => state.dataVersion);
  const actions = useDispatch();
  useState(() => {
    leadGenAnalytics("mylifecardprelogin", profile);
  }, []);
  return (
    <>
      <HeaderInnerPageGradient
        title="My Life Card"
        showCloseButton={false}
        onPressBack={() => {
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
      <ScrollView>
        {/* Image Container */}
        <View style={styles.imageContainer}>
          <Image style={styles.image} source={lifecardSplash} />
        </View>

        {/* Blue Container */}
        <View style={styles.blueContainer}>
          <Text style={styles.blueContainerTitleText}>
            My Life Card Privilege
          </Text>
          <Text style={styles.blueContainerSubtitleText}>
            Our MetLife Digital Life Card offers exclusive discounts at a wide
            range of hospitals, clinics and diagnostic centres.
          </Text>
        </View>

        {/* Black Container */}
        <View style={styles.blackContainer}>
          <View style={styles.iconLockContainer}>
            <Image style={styles.iconLock} source={lock} />
          </View>
          <Text style={[styles.blackContainerText, isLoggedIn && { flex: 1 }]}>
            {!isLoggedIn
              ? "Only eligible for policy owner"
              : "Please check the eligibility criteria for more details"}
          </Text>
        </View>

        {/* White Container */}
        <View style={styles.whiteContainer}>
          <View style={{ paddingHorizontal: 16 }}>
            <View style={styles.carouselTitleContainer}>
              <Text style={styles.carouselTitleText}>Who is Eligible</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate("InsurancePlans")}
              >
                <Text style={styles.carouselTitleLink}>See all</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.carouselSubtitleText}>
              Policy owner with current payments for protection premiums
              starting at NRs. 3000.00 and for coverages starting at NRs.
              700,000.00 are eligible for this feature.
            </Text>
          </View>
          <CardCarousel data={data} />
          <View style={{ paddingHorizontal: 16, marginBottom: 30 }}>
            <TextIconCardWithCTABorder
              cardTitle="Learn more how to unlock this feature."
              description="Our experts are here to help you!"
              footerText={
                isLoggedIn && isPolicyHolder
                  ? "Call My Agent"
                  : "Talk to Our Agent"
              }
              onCustomEntryCardPress={
                isLoggedIn && isPolicyHolder
                  ? () => Linking.openURL("tel:+97715970166")
                  : () =>
                      navigation.navigate("ContactAnAgent", {
                        from: "MyLifeCard",
                      })
              }
            />
          </View>
          <View style={styles.buttonContainer}>
            {isLoggedIn && !isPolicyHolder && (
              <MetLifeButton
                isFullWidth
                text="Talk to Our Agent"
                onPress={() =>
                  navigation.navigate("ContactAnAgent", {
                    from: "MyLifeCard",
                  })
                }
              />
            )}
            {isLoggedIn && isPolicyHolder && (
              <MetLifeButton
                isFullWidth
                text="Call My Agent"
                onPress={() => Linking.openURL("tel:+97715970166")}
              />
            )}
          </View>
        </View>
      </ScrollView>
      <View
        style={{
          ...styles.buttonContainer,
          backgroundColor: COLORS.white,
        }}
      >
        {!isLoggedIn && (
          <>
            {/* <MetLifeButton
                  style={{ width: "48%" }}
                  variant="secondary"
                  text="Register"
                  onPress={() => setShowRegistrationModal(true)}
                /> */}
            <MetLifeButton
              style={{ width: "100%" }}
              variant="primary"
              text="Login / Register"
              onPress={() => {
                if (isAlreadyUser?.registededUser) {
                  setShowLoginModal(true);
                  return;
                }
                setShowRegistrationModal(true);
              }}
            />
          </>
        )}
      </View>

      <Login
        isVisible={showLoginModal}
        onPressClose={() => setShowLoginModal(false)}
        onPressBackdrop={() => setShowLoginModal(false)}
        onPressRegisterNow={() => {
          setShowLoginModal(false);
          setTimeout(() => {
            setShowRegistrationModal(true);
          }, 500);
        }}
        onChildClose={() => setShowLoginModal(false)}
      />
      <Registration
        isVisible={showRegistrationModal}
        onPressClose={() => setShowRegistrationModal(false)}
        onPressBackdrop={() => setShowRegistrationModal(false)}
        onChildClose={() => setShowRegistrationModal(false)}
        onPressLogin={() => {
          setShowRegistrationModal(false);
          setTimeout(() => {
            setShowLoginModal(true);
          }, 500);
        }}
        onPressRegister={() => {
          setShowRegistrationModal(false);
          setTimeout(() => {
            setShowRegistrationModal(true);
          }, 500);
        }}
      />
    </>
  );
};
