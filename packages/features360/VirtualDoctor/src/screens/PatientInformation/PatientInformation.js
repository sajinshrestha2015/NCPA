import React, { useState, useEffect, useContext, useRef } from "react";
import { Platform, Text, View, Animated } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { TextInputController } from "@metlife-one/textinputcontroller";
import { Button } from "@metlife-one/button";
import { CheckBox } from "@metlife-one/checkbox";
import { InfoCard } from "@metlife-one/infocard";
import { RadioButton } from "@metlife-one/radiobutton";
import * as assets from "@metlife-one/assets";
import * as validators from "@metlife-one-nepal/validators";
import { useAuth } from "@metlife-apac/react-hooks";

import { styles } from "./PatientInformation.styles";
import { Context } from "../../options/context";

import { useSafeAreaInsets } from "react-native-safe-area-context";

const PatientData = ["Myself", "Others"];

const PatientInformation = ({ navigation }) => {
  const store = useSelector((state) => {
    return {
      virtualDoctor: state.virtualDoctor,
    };
  });

  const formData = store?.virtualDoctor?.formData || {};

  const insets = useSafeAreaInsets();

  const scrolling = useRef(new Animated.Value(0)).current;
  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(1);

  const {
    control,
    getValues,
    handleSubmit,
    setFocus,
    formState: { errors },
    reset,
    setValue,
  } = useForm({
    mode: "onSubmit",
    defaultValues: {
      patientName: "",
      patientNumber: "",
      contactEmail: "",
      contactName: "",
      contactNumber: "",
    },
  });
  const [patientType, setPatientType] = useState(
    formData?.patientType || "Myself"
  );
  const [isContactPersonSame, setIsContactPersonSame] = useState(false);
  const { profile } = useAuth();

  const { setVirtualDoctorFormData } = useContext(Context);

  useEffect(() => {
    if (profile && patientType === "Myself") {
      setValue("patientName", profile?.name || "");
      setValue("patientNumber", profile?.userName?.toString() || "");
      setValue("contactEmail", profile?.email || "");
    }
  }, []);

  useEffect(() => {
    if (formData?.patientName !== "") {
      setPatientType(formData?.patientType || "Myself");

      setValue("patientName", formData?.patientName || "");
      setValue("patientNumber", formData?.patientNumber || "");
      setValue("contactEmail", formData?.contactEmail || "");
      setValue("contactName", formData?.contactName || "");
      setValue("contactNumber", formData?.contactNumber || "");
      setIsContactPersonSame(formData?.samePatientInfo || false);
    }
  }, [formData]);

  const handleRadioButtonChange = (val) => {
    reset();
    setPatientType(val);
    setIsContactPersonSame(false);
    if (val === "Myself") {
      setValue("patientName", profile?.name || "");
      setValue("patientNumber", profile?.mobileNumber?.toString() || "");
      setValue("contactEmail", profile?.email || "");
    }
  };

  const handleIsContactPersonSame = (val) => {
    if (val) {
      setValue("contactName", getValues()?.patientName);
      setValue("contactNumber", getValues()?.patientNumber);
    } else {
      setValue("contactName", "");
      setValue("contactNumber", "");
    }
    setIsContactPersonSame(val);
  };

  const handleNextButtonPress = (value) => {
    let newData = isContactPersonSame
      ? {
          contactName: value?.patientName || "",
          contactNumber: value?.patientNumber || "",
        }
      : {
          contactName: value?.contactName || "",
          contactNumber: value?.contactNumber || "",
        };

    setVirtualDoctorFormData({
      ...formData,
      ...value,
      ...newData,
      samePatientInfo: isContactPersonSame,
      patientType,
    });

    navigation.navigate("DescribeSymptoms");
  };

  const handleExitPress = () => {
    navigation.navigate("BottomNavigator", {
      screen: "360Health",
    });
  };

  return (
    <View style={styles.mainContainer}>
      <AnimationScrollHeader
        handleImageHeight={(i) => {
          setPadding(i);
        }}
        scrolling={scrolling}
        numberOfLines={numOfLines}
        showBackBtn={true}
        showCloseBtn={true}
        backHandler={() => navigation.goBack(null)}
        headerType="medium"
        subTitle="Enter patient’s information"
        isProgressBar={true}
        initial={3}
        final={7}
        exitHandler={handleExitPress}
      />

      <View
        style={[
          styles.mainContainer,
          {
            paddingBottom: insets?.bottom || wp(4),
          },
        ]}
      >
        <Animated.ScrollView
          contentContainerStyle={{ paddingTop: padding + hp(1) }}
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
            {
              useNativeDriver: true,
              listener: (event) => {
                // if (Platform.OS === "android") {
                const offsetY = event.nativeEvent.contentOffset.y;
                if (offsetY >= 90) {
                  setNumOfLines(1);
                } else {
                  setNumOfLines(5);
                }
                // }
              },
            }
          )}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
        >
          <KeyboardAwareScrollView
            keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
          >
            <View style={styles.contentContainer}>
              <RadioButton
                title="Booking For"
                RadioInfo={PatientData}
                isSelected
                selectedValue={patientType}
                updateSelectedValue={handleRadioButtonChange}
              />

              <View style={styles.marginTop15}>
                <TextInputController
                  control={control}
                  testID="patientName"
                  accessibilityLabel="patientName"
                  placeHolder={"Patient Name"}
                  errMsg={errors.patientName?.message || ""}
                  returnKeyType="next"
                  onSubmitEditing={() => setFocus("patientNumber")}
                  fieldName="patientName"
                  validationRules={{
                    required: {
                      value: true,
                      message: "This field is required.",
                    },
                  }}
                />
              </View>

              <View style={styles.marginTop15}>
                <TextInputController
                  control={control}
                  testID="patientNumber"
                  accessibilityLabel="patientNumber"
                  placeHolder={"Contact Number"}
                  errMsg={errors.patientNumber?.message || ""}
                  returnKeyType={Platform.OS === "ios" ? "done" : "next"}
                  onSubmitEditing={() => setFocus("contactEmail")}
                  keyboardType={"number-pad"}
                  fieldName="patientNumber"
                  validationRules={{
                    required: {
                      value: true,
                      message: "This field is required.",
                    },
                    validate: (v) => {
                      if (!validators.isMobilePhone(v, "ne-NP")) {
                        return "Contact number is invalid.";
                      }
                    },
                  }}
                />
              </View>

              <View style={styles.marginTop15}>
                <TextInputController
                  control={control}
                  testID="contactEmail"
                  accessibilityLabel="contactEmail"
                  placeHolder={"Contact Email"}
                  errMsg={errors.contactEmail?.message || ""}
                  fieldName="contactEmail"
                  keyboardType={"email-address"}
                  autoCapitalize="none"
                  validationRules={{
                    required: {
                      value: true,
                      message: "This field is required.",
                    },
                    validate: (v) => {
                      if (!validators.isEmail(v)) {
                        return "Please provide a valid email address.";
                      }
                    },
                  }}
                />
              </View>

              {/*  <FontedText
              text="Medical report will be sent to this email."
              fontSize={12}
              fontFamily={assets?.fontFamily?.NotoSans?.Regular}
              color={assets?.darkgray}
              customTextStyle={{
                lineHeignt: 17,
                marginTop: 5,
                marginBottom: 30,
              }}
            /> */}
              <View style={styles.marginTop15}>
                <Text
                  style={[
                    assets?.fontStyles?.h3,
                    { color: assets?.darkestgray },
                  ]}
                >
                  Contact Person
                </Text>
              </View>

              <View style={styles.marginTop15}>
                <InfoCard>
                  <Text
                    style={[
                      assets?.fontStyles?.secondary,
                      { color: assets?.darkestgray, lineHeight: 19 },
                    ]}
                  >
                    The doctor’s office will call to confirm your appointment
                    within{" "}
                    <Text
                      style={{ fontFamily: assets.fontFamily.NotoSans.Bold }}
                    >
                      2 business days.
                    </Text>
                  </Text>
                </InfoCard>
              </View>

              <View style={styles.marginTop15}>
                <CheckBox
                  text="Use the same information as the Patient."
                  checked={isContactPersonSame}
                  onClick={() =>
                    handleIsContactPersonSame(!isContactPersonSame)
                  }
                />
              </View>

              {!isContactPersonSame && (
                <>
                  <View style={styles.marginTop15}>
                    <TextInputController
                      control={control}
                      testID="contactName"
                      accessibilityLabel="contactName"
                      placeHolder={"Contact Name"}
                      errMsg={errors.contactName?.message || ""}
                      returnKeyType="next"
                      onSubmitEditing={() => setFocus("contactNumber")}
                      fieldName="contactName"
                      validationRules={{
                        required: {
                          value: true,
                          message: "This field is required.",
                        },
                      }}
                    />
                  </View>

                  <View style={styles.marginTop15}>
                    <TextInputController
                      control={control}
                      testID="contactNumber"
                      accessibilityLabel="contactNumber"
                      placeHolder={"Contact Number"}
                      keyboardType={"number-pad"}
                      errMsg={errors.contactNumber?.message || ""}
                      returnKeyType={Platform.OS === "ios" ? "done" : "next"}
                      onSubmitEditing={() => setFocus("contactEmail1")}
                      fieldName="contactNumber"
                      validationRules={{
                        required: {
                          value: true,
                          message: "This field is required.",
                        },
                        validate: (v) => {
                          if (!validators.isMobilePhone(v, "ne-NP")) {
                            return "Contact number is invalid.";
                          }
                        },
                      }}
                    />
                  </View>
                </>
              )}
            </View>
          </KeyboardAwareScrollView>
        </Animated.ScrollView>

        <Button
          testID="subumitBtn"
          accessibilityLabel="subumitBtn"
          text="Next"
          onPress={handleSubmit(handleNextButtonPress)}
          primary={true}
          whiteReversed={false}
          style={{
            marginHorizontal: wp(4),
            marginTop: wp(5),
          }}
        />
      </View>
    </View>
  );
};

export default PatientInformation;
