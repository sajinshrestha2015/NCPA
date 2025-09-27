import React, { useState, useEffect, useContext, useRef } from "react";
import { Platform, Text, View, Animated } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useSafeAreaInsets } from "react-native-safe-area-context";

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

const PatientData = ["Myself", "Others"];

const PatientInformation = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const scrolling = useRef(new Animated.Value(0)).current;
  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(1);

  const store = useSelector((state) => {
    return {
      internationalDoctor: state.internationalDoctor,
    };
  });

  const formData = store?.internationalDoctor?.formData || {};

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
      contactEmail1: "",
    },
  });

  const [patientType, setPatientType] = useState(
    formData?.patientType || "Myself"
  );
  const [isContactPersonSame, setIsContactPersonSame] = useState(false);

  const { profile } = useAuth();
  const { setInternationalDoctorFormData } = useContext(Context);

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
      setValue("contactEmail1", formData?.contactEmail1 || "");
      setIsContactPersonSame(formData?.samePatientInfo || false);
    }
  }, [formData]);

  const resetAnimatedScrollHeader = () => {
    Animated.timing(scrolling, {
      toValue: 0,
      duration: 0,
      useNativeDriver: true,
    }).start();
  };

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
      setValue("contactEmail1", getValues()?.contactEmail);
    } else {
      setValue("contactName", "");
      setValue("contactNumber", "");
      setValue("contactEmail1", "");
    }

    setIsContactPersonSame(val);

    // resetAnimatedScrollHeader();
  };

  const handleNextButtonPress = (value) => {
    let newData = isContactPersonSame
      ? {
          contactName: value?.patientName || "",
          contactNumber: value?.patientNumber || "",
          contactEmail1: value?.contactEmail?.trim() || "",
        }
      : {
          contactName: value?.contactName || "",
          contactNumber: value?.contactNumber || "",
          contactEmail1: value?.contactEmail1?.trim() || "",
        };

    setInternationalDoctorFormData({
      ...formData,
      ...value,
      ...newData,
      contactEmail: value?.contactEmail?.trim(),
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
    <>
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
                const offsetY = event.nativeEvent.contentOffset.y;
                if (offsetY >= 90) {
                  setNumOfLines(1);
                } else {
                  setNumOfLines(5);
                }
              },
            }
          )}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
        >
          <KeyboardAwareScrollView
            keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
          >
            <View style={styles.container}>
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
                  autoCapitalize="none"
                  validationRules={{
                    required: {
                      value: true,
                      message: "This field is required.",
                    },
                    validate: (v) => {
                      const newVal = v.trim();
                      if (!validators.isEmail(newVal)) {
                        return "Please provide a valid email address.";
                      }
                    },
                  }}
                />
              </View>

              <View style={styles.marginTop15}>
                <Text
                  style={[
                    assets?.fontStyles?.h3,
                    { color: assets?.darkestgray },
                  ]}
                >
                  Contact Person
                </Text>

                <View style={styles.marginTop15}>
                  <InfoCard>
                    <Text
                      style={[
                        assets?.fontStyles?.secondary,
                        { color: assets?.darkestgray, lineHeight: 19 },
                      ]}
                    >
                      We will check the doctor’s availability and call you to
                      confirm your appointment time.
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

                  <View style={styles.marginTop15}>
                    <TextInputController
                      control={control}
                      testID="contactEmail"
                      accessibilityLabel="contactEmail"
                      placeHolder={"Contact Email"}
                      keyboardType={"email-address"}
                      errMsg={errors.contactEmail1?.message || ""}
                      fieldName="contactEmail1"
                      autoCapitalize="none"
                      validationRules={{
                        required: {
                          value: true,
                          message: "This field is required.",
                        },
                        validate: (v) => {
                          const newVal = v.trim();
                          if (!validators.isEmail(newVal)) {
                            return "Please provide a valid email address.";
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
          final={6}
          exitHandler={handleExitPress}
        />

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
    </>
  );
};

export default PatientInformation;
