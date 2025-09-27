import React, { useState, useEffect, useContext, useCallback } from "react";
import { View, Text, Image, Dimensions } from "react-native";
import { HeaderInnerPageGradient } from "@metlife-one/header";
import styles from "./Steps.style";
import { facescan, fingerscan, bg1 } from "../assets";
import { useForm } from "react-hook-form";
import { MetLifeButton } from "@metlife-one/button";
import { useAuth } from "@metlife-apac/react-hooks";
import { xdmEdgeSendEvent } from "../../../../commons/helper";

export const BinahStepThree = ({ route, navigation }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { type } = route.params;
  const { profile } = useAuth();

  useEffect(() => {
    xdmEdgeSendEvent({
      eventType: "views", //views
      currentPage: "start scanning/health risk assessment/np one",
      previousPage:
        "choose assessment method - welcome/health risk assessment/np one",
      profile: profile,
    });
  }, [navigation]);

  return (
    <>
      <View>
        {type === "face" ? (
          <View style={styles.containerOne}>
            <HeaderInnerPageGradient
              title=""
              onPressBack={() => navigation.goBack()}
              showCloseButton={true}
              onPressClose={() => navigation.goBack()}
            />
            <Image
              source={bg1}
              style={{
                height: Dimensions.get("screen").height,
                width: Dimensions.get("screen").width,
              }}
            ></Image>
            <Image style={styles.imageThreeA} source={facescan}></Image>

            <Text style={styles.messageThreeA}>
              Get ready to start scanning.
            </Text>
            <Text style={styles.messageThreeB}>
              Position your face within the circular frame and then stay still.
              Make sure your face is visible and free of reflected light in the
              camera.
            </Text>
          </View>
        ) : (
          <View style={styles.containerOne}>
            <HeaderInnerPageGradient
              title=""
              onPressBack={() => navigation.goBack()}
              showCloseButton={true}
              onPressClose={() => navigation.goBack()}
            />
            <Image
              source={bg1}
              style={{
                height: Dimensions.get("screen").height,
                width: Dimensions.get("screen").width,
              }}
            ></Image>
            <Image style={styles.imageThreeA} source={fingerscan}></Image>

            <Text style={styles.messageThreeA}>
              Get ready to start scanning.
            </Text>
            <Text style={styles.messageThreeB}>
              Place your index finger on the main rear camera with moderate
              pressure. Make sure your finger completely covers the camera lens.
            </Text>
          </View>
        )}

        <MetLifeButton
          style={styles.buttonThreeA}
          variant="primary-reverse"
          text="Start"
          onPress={() => {
            xdmEdgeSendEvent({
              eventType: "interactions", //views
              cta: "Start",
              type: "other",
              currentPage: "start scanning/health risk assessment/np one",
              previousPage:
                "choose assessment method - welcome/health risk assessment/np one",
              profile: profile,
            });
            navigation.navigate("BinahCamera", { type: type });
          }}
        />
      </View>
    </>
  );
};
