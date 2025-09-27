import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import Config from "react-native-config";
import { useQuery } from "@tanstack/react-query";
import { axiosPrivate } from "@metlife-one/apiclient";
import { Loader } from "@metlife-one/loader";
import { HeaderInnerPage } from "@metlife-one/header";
import { EmptyModal } from "@metlife-one/modal";
import { ModalWithWebview } from "@metlife-one/modalwithwebview";
import { VirtualCard } from "../../components/VirtualCard/VirtualCard";
import { MetLifeButton } from "@metlife-one/button";
import { styles } from "./MyLifeCard.styles";
import { leadGenAnalytics } from "@metlife-one/adobeanalytics";
import { useAuth } from "@metlife-apac/react-hooks";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
import OpinatWebview from "@metlife-one/opinatwebview";
import {
  opinatConstants,
  opinatDecode,
} from "@metlife-one/healthypushreminder/src/screens/HealthyPushReminderList/opinat";
// import { opinatConstants } from "../../../../../utils/common";
export const MyLifeCard = ({ navigation }) => {
  const [openOpinatModal, setOpenOpinatModal] = useState(false);
  const { data, isLoading } = useQuery({
    queryKey: ["lifecard"],
    queryFn: () =>
      axiosPrivate
        .get(`${Config.API_URL}/lifecard/membership`)
        .then((res) => {
          return res.data;
        })
        .catch((err) => {}),
  });
  const [showDealsModal, setShowDealsModal] = useState(false);
  const [showVerticalCard, setShowVerticalCard] = useState(false);
  const [isPressing, setIsPressing] = useState(false);
  const { isLoggedIn } = useAuth();
  const profile = useAuth();

  console.log(profile.profile.vasHealthSubscriberId, "profile");
  // useState(() => {
  // leadGenAnalytics("mylifecarddigitalcard", profile);
  // }, []); //Done on entry point
  useState(() => {
    if (showVerticalCard) {
      xdmEdgeSendEvent({
        eventType: "views", //views
        currentPage: "enlarged digital card/my life card/np one",
        previousPage: "digital card/my life card/np one",
        profile: profile,
      });
      // leadGenAnalytics("mylifecarddigitalcardenlarge", profile);
    }
  }, [showVerticalCard.toString()]);
  return (
    <>
      {isLoading && <Loader />}
      <View style={{ flex: 1 }}>
        <HeaderInnerPage
          title="My Life Card"
          showCloseButton={false}
          showBackButton={true}
          onPressBack={() => {
            if (isLoggedIn) {
              opinatDecode({
                campaignName: opinatConstants.life_card_campaign,
                subscriberId: profile?.profile?.vasHealthSubscriberId,
                success: (response) => {
                  console.log(response, "response");
                  setOpenOpinatModal(true);
                },
                failure: () => {
                  navigation.goBack();
                },
              });
              return;
            }
            navigation.goBack();
          }}
        />
        <View style={styles.cardContainer}>
          <Pressable
            onPress={() => {
              // leadGenAnalytics("mylifecarddigitalcardpress", profile);
              xdmEdgeSendEvent({
                eventType: "interactions", //views
                cta: "My Life Card",
                type: "other",
                currentPage: "enlarged digital card/my life card/np one",
                previousPage: "digital card/my life card/np one",
                profile: profile,
              });

              setShowVerticalCard(true);
            }}
            onPressIn={() => setIsPressing(true)}
            onPressOut={() => setIsPressing(false)}
          >
            <VirtualCard
              name={data?.data?.lifeCard?.name}
              policyNumber={data?.data?.lifeCard?.policyNumber}
              validity={data?.data?.lifeCard?.cardValidity}
              style={[isPressing && { transform: [{ scale: 1.005 }] }]}
            />
          </Pressable>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>My Life Card Benefits</Text>
          <View style={styles.divider} />
          <Text style={styles.textSubtitle}>
            {`You are entitled to discounts on services provided by a wide range of partners, such as hospitals, clinics, and diagnostic centers.\n\nThe offers are exclusive to all My Life Card holders and their eligible dependents.`}
          </Text>
        </View>
        <View style={styles.buttonContainer}>
          <MetLifeButton
            isFullWidth
            variant="secondary"
            text="View Our Exclusive Deals"
            onPress={() => {
              xdmEdgeSendEvent({
                eventType: "interactions", //views
                cta: "View Our Exclusive Deals",
                type: "other",
                currentPage: "digital card/my life card/np one",
                previousPage: "home/np one",
                profile: profile,
              });
              setShowDealsModal(true);
              xdmEdgeSendEvent({
                eventType: "views", //views
                currentPage:
                  "life card discounts/digital card/my life card/np one",
                previousPage: "digital card/my life card/np one",
                profile: profile,
              });
            }}
          />
        </View>
      </View>
      <ModalWithWebview
        title="Life Card Discounts"
        hyperlink={"https://www.metlife.com.np/en/health/lifecard/discounts/"}
        isVisible={showDealsModal}
        onPressClose={() => setShowDealsModal(false)}
        onPressBackdrop={() => setShowDealsModal(false)}
      />
      <EmptyModal
        isVisible={showVerticalCard}
        onPressClose={() => setShowVerticalCard(false)}
        onPressBackdrop={() => setShowVerticalCard(false)}
      >
        <VirtualCard
          name={data?.data?.lifeCard?.name}
          policyNumber={data?.data?.lifeCard?.policyNumber}
          validity={data?.data?.lifeCard?.cardValidity}
          style={{ transform: [{ rotate: "90deg" }, { scale: 1.6 }] }}
        />
      </EmptyModal>
      <OpinatWebview
        onPressClose={() => {
          setOpenOpinatModal(false);
          navigation.navigate("360Health");
        }}
        visible={openOpinatModal}
        internal_code={profile?.profile?.vasHealthSubscriberId}
      />
    </>
  );
};
