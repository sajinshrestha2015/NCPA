import React, { useEffect, useState } from "react";
import { ScrollView, View, Text, Image, Dimensions } from "react-native";
import { HeaderWithGradient } from "@metlife-one/headerwithgradient";
import styles from "./Steps.style";
import { step1img } from "../assets";
import { MetLifeButton } from "@metlife-one/button";
import { TermsAndCondition } from "@metlife-one/termsandcondition";
import { useForm, Controller } from "react-hook-form";
import Toast from "react-native-toast-message";
import { useAuth } from "@metlife-apac/react-hooks";
import axios from "axios";
import Config from "react-native-config";
import { xdmEdgeSendEvent } from "../../../../commons/helper";
import OptinatWebview from "@metlife-one/opinatwebview";
import {
  opinatConstants,
  opinatDecode,
} from "@metlife-one/healthypushreminder/src/screens/HealthyPushReminderList/opinat";

const API_ENDPOINT = Config.API_URL + "/health-risk-assessment/accept-terms";

export const BinahStepOne = ({ navigation }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    shouldFocusError: false,
  });
  const [openOpinatModal, setOpenOpinatModal] = useState(false);

  useEffect(() => {
    xdmEdgeSendEvent({
      eventType: "views", //views
      currentPage: "welcome/health risk assessment/np one",
      previousPage: "home/np one",
      profile: profile,
    });
  }, [navigation]);

  useEffect(() => {
    if (errors.tnc) {
      Toast.show({
        text1: errors.tnc?.message,
        type: "error",
        position: "top",
      });
    } else {
      Toast.hide();
    }
  }, [errors.tnc]);

  const { profile, isLoggedIn } = useAuth();

  const onSubmit = () => {
    xdmEdgeSendEvent({
      eventType: "interactions", //views
      cta: "Start scanning",
      type: "other",
      currentPage: "welcome/health risk assessment/np one",
      previousPage: "home/np one",
      profile: profile,
    });
    navigation.navigate("BinahStepTwo");
    // updateAcceptTnC();
  };

  const updateAcceptTnC = async () => {
    const formattedData = {
      userName: profile?.userName,
      activityName: "health-risk-assessment",
      activityStatus: 1,
      isUserRegistered: 1,
    };

    try {
      const res = await axios.post(API_ENDPOINT, formattedData);
      // __DEV__ && console.log(res);
      if (res.status !== 200) {
        throw new Error();
      } else if (res.status == 200) {
        navigation.navigate("BinahStepTwo");
      }
    } catch (error) {
      // __DEV__ && console.log(error);
    }
  };

  return (
    <>
      <View style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container}>
          <Image
            style={{ width: Dimensions.get("screen").width }}
            source={step1img}
          ></Image>
          <View>
            <Text style={styles.messageOneA}>
              Obtain your health{"\n"}information within a minutes.
            </Text>
            <Text style={styles.messageOneB}>
              Scan your face for quick health{"\n"}analysis.
            </Text>
          </View>

          <View
            style={{
              backgroundColor: "white",
              flex: 1,
            }}
          >
            {/* TnC */}
            <View
              style={{
                marginVertical: 10,
                marginLeft: 32,
                marginRight: 32,
              }}
            >
              <Controller
                name="tnc"
                control={control}
                rules={{
                  required: {
                    value: true,
                    message:
                      "You must agree to the Terms and Conditions and Privacy Statement to continue.",
                  },
                }}
                render={({ field: { ref, value, onChange } }) => (
                  <TermsAndCondition
                    ref={ref}
                    isChecked={value}
                    onCheck={onChange}
                    isError={errors.tnc ? true : false}
                    //errorMessage={errors.tnc?.message}
                  />
                )}
              />
              <MetLifeButton
                style={styles.buttonOneA}
                variant="primary"
                text="Start scanning"
                onPress={handleSubmit(onSubmit)}
              />
            </View>
          </View>
        </ScrollView>
      </View>
      <View
        style={{
          position: "absolute",
          width: Dimensions.get("screen").width,
          zIndex: 9999,
          height: Dimensions.get("screen").height * 0.1,
        }}
      >
        <HeaderWithGradient
          title="Health Risk Assessments"
          onBackButtonPress={() => {
            const navigate = () => {
              if (navigation.canGoBack()) {
                navigation.goBack();
              }
              navigation.navigate("BottomNavigator", {
                screen: "Home",
              });
            };
            if (isLoggedIn) {
              opinatDecode({
                campaignName: opinatConstants.health_risk_assement,
                subscriberId: profile?.vasHealthSubscriberId,
                success: () => {
                  setOpenOpinatModal(true);
                },
                failure: () => {
                  navigate();
                },
              });
              return;
            }
            navigate();
            return false;
          }}
        />
      </View>
      <OptinatWebview
        onPressClose={() => {
          setOpenOpinatModal(false);
          navigation.navigate("BottomNavigator", {
            screen: "Home",
          });
        }}
        visible={openOpinatModal}
        internal_code={profile?.vasHealthSubscriberId}
      />
    </>
  );
};
