import React, { useState, useEffect, useContext, useRef } from "react";
import { Platform, Text, View, Animated } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { TextInputController } from "@metlife-one/textinputcontroller";
import { FontedText } from "@metlife-one/fontedtext";
import { Button } from "@metlife-one/button";
import { CheckBox } from "@metlife-one/checkbox";
import { InfoCard } from "@metlife-one/infocard";
import { RadioButton } from "@metlife-one/radiobutton";
import { DropDownInputModal } from "@metlife-one/dropdowninputmodal";
import * as assets from "@metlife-one/assets";
import * as validators from "@metlife-one-nepal/validators";
import { useAuth } from "@metlife-apac/react-hooks";
import { AllActions } from "@metlife-apac/react-context-actions";

import { styles } from "./PatientInformation.styles";
import { Context } from "../../options/context";
import { myTypes } from "../../options/adaptor";
import { endTime } from "@metlife-one/adobeanalytics/src/analytics";
import { xdmEdgeSendEvent } from "@metlife-one/helper";

const PatientData = ["Myself", "Others"];
const RelationShipData = [
  "Father",
  "Mother",
  "Spouse",
  "Children",
  "Grandchildren",
];

const PatientInformation = ({ navigation }) => {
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
      relationship: "",
    },
  });
  const [patientType, setPatientType] = useState("Myself");
  const [isContactPersonSame, setIsContactPersonSame] = useState(false);

  const actions = useDispatch();

  const store = useSelector((state) => {
    return {
      dashboard: state.dashboard,
      teleDoctor: state.teleDoctor,
    };
  });

  const formData = store?.teleDoctor?.formData || {};

  const { setTeleDoctorFormData } = useContext(Context);

  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "enter patient's information/tele doc/np one",
      previousPage: "select doctor step2/tele doc/np one",
      profile: profile,
      formName: "Tele Doctor Form",
    };
    xdmEdgeSendEvent(data);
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
      setValue("relationship", formData?.relationship || "");
      setIsContactPersonSame(formData?.samePatientInfo || false);
    }
  }, [formData]);

  const handleRadioButtonChange = (val) => {
    reset();
    setIsContactPersonSame(false);

    if (val === "Myself") {
      setValue("patientName", profile?.name || "");
      setValue("patientNumber", profile?.mobileNumber?.toString() || "");
      setValue("contactEmail", profile?.email || "");
    }
    setPatientType(val);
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

  const { profile } = useAuth();

  const handleNextButtonPress = (value) => {
    setTeleDoctorFormData({
      ...formData,
      ...value,
      contactEmail: value.contactEmail.trim(),
      contactName: isContactPersonSame ? value.patientName : value.contactName,
      contactNumber: isContactPersonSame
        ? value?.patientNumber
        : value.contactNumber,
      samePatientInfo: isContactPersonSame,
      patientType,
    });

    const data = {
      eventType: "interactions", //views
      currentPage: "enter patient's information/tele doc/np one",
      previousPage: "select doctor step2/tele doc/np one",
      cta: "Next",
      type: "other",
      profile: profile,
      formName: "Tele Doctor Form",
    };
    xdmEdgeSendEvent(data);

    navigation.navigate("Symptoms");
  };

  const handleExitPress = () => {
    endTime();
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

      <View style={{ flex: 1, paddingBottom: insets?.bottom || wp(4) }}>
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
                  testID="patientInformation-patientName-input"
                  accessibilityLabel="patientInformation-patientName-input"
                  placeHolder={"Patient Name"}
                  errMsg={errors.patientName?.message}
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
                  testID="patientInformation-patientNumber-input"
                  accessibilityLabel="patientInformation-patientNumber-input"
                  placeHolder={"Contact Number"}
                  errMsg={errors.patientNumber?.message}
                  returnKeyType={Platform.OS === "ios" ? "done" : "next"}
                  onSubmitEditing={() => setFocus("contactEmail")}
                  keyboardType={"number-pad"}
                  returnType="next"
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
                  testID="patientInformation-contactEmail-input"
                  accessibilityLabel="patientInformation-contactEmail-input"
                  placeHolder={"Contact Email"}
                  errMsg={errors.contactEmail?.message}
                  returnKeyType="next"
                  onSubmitEditing={() => setFocus("addressLine1")}
                  returnType="next"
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

              {patientType === "Others" && (
                <View style={styles.marginTop15}>
                  <Controller
                    control={control}
                    render={({ field: { onChange, value } }, ...props) => (
                      <DropDownInputModal
                        type="relationship"
                        label="Relationship"
                        data={RelationShipData}
                        value={value}
                        onSelect={(val) => {
                          onChange(val || "");
                        }}
                        errMsg={errors.relationship?.message}
                        {...props}
                      />
                    )}
                    name="relationship"
                    rules={{
                      required: {
                        value: true,
                        message: "This field is required.",
                      },
                    }}
                  />
                </View>
              )}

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
                    within
                    <Text
                      style={{ color: assets?.darkestgray, fontWeight: "bold" }}
                    >
                      {" "}
                      2 business days
                    </Text>
                    .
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
                      testID="patientInformation-contactName-input"
                      accessibilityLabel="patientInformation-contactName-input"
                      placeHolder={"Contact Name"}
                      errMsg={errors.contactName?.message}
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
                      testID="patientInformation-contactNumber-input"
                      accessibilityLabel="patientInformation-contactNumber-input"
                      placeHolder={"Contact Number"}
                      keyboardType={"number-pad"}
                      errMsg={errors.contactNumber?.message}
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
          onPress={handleSubmit(handleNextButtonPress, (error, ess) => {
            // __DEV__ && console.log(error);
            const data = {
              eventType: "interactions", //views
              currentPage: "enter patient's information/tele doc/np one",
              previousPage: "select doctor step2/tele doc/np one",
              profile: profile,
              formName: "Tele Doctor Form",
              errorMessage: Object.entries(error)
                .map((v) => v[0] + " - " + v[1]?.message)
                .toString(),
              experienceObj: {
                _experience: {
                  analytics: {
                    event301to400: {
                      event307: {
                        value: 1,
                      },
                    },
                  },
                },
              },
            };
            xdmEdgeSendEvent(data);
          })}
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
