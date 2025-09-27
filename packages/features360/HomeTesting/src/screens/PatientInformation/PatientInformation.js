import React, {
  useState,
  useEffect,
  useContext,
  useRef,
  useCallback,
} from "react";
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

import { styles } from "./PatientInformation.styles";
import { Context } from "../../options/context";
import { Context as LoginContext } from "@metlife-one/login";
import { AllActions } from "@metlife-apac/react-context-actions";
import { myTypes } from "../../options/adaptor";
import Toast from "react-native-toast-message";
import { useAuth } from "@metlife-apac/react-hooks";
import { xdmEdgeSendEvent } from "@metlife-one/helper";

const PatientData = ["Myself", "Others"];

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
      addressLine1: "",
      addressLine2: "",
      region: "",
      postCode: "",
      contactName: "",
      contactNumber: "",
    },
  });

  const store = useSelector((state) => {
    return {
      homeTesting: state.homeTesting,
    };
  });
  const formData = store?.homeTesting?.formData || {};

  const [patientType, setPatientType] = useState(
    formData?.patientType || "Myself"
  );
  const [isContactPersonSame, setIsContactPersonSame] = useState(false);
  const [showInsideRingroad, setShowInsideRingroad] = useState(false);
  const [isInsideRingroad, setIsInsideRingroad] = useState(false);

  const actions = useDispatch();

  const { profile, isLoggedIn } = useAuth();

  const { setHomeTestingFormData } = useContext(Context);

  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "enter patient information/home medical test/np one",
      previousPage: "select doctor/home medical test/np one",
      profile: profile,
      formName: "Home Testing Form",
      experienceObj: {
        _experience: {
          analytics: {
            event1to100: {
              event18: {
                value: 1,
              },
            },
          },
        },
      },
    };
    xdmEdgeSendEvent(data);
    if (profile && patientType === "Myself") {
      setValue("patientName", profile?.name || "");
      setValue("patientNumber", profile?.userName?.toString() || "");
      setValue("contactEmail", profile?.email || "");
      setValue("addressLine1", profile?.address_line1 || "");
      setValue("addressLine2", profile?.address_line2 || "");
      setValue("region", profile?.region || "");
      setValue("postCode", profile?.post_code?.toString() || "");
      setShowInsideRingroad(
        profile?.region === "kathmandu" || profile?.region === "lalitpur"
      );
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
      setValue("addressLine1", formData?.addressLine1 || "");
      setValue("addressLine2", formData?.addressLine2 || "");
      setValue("region", formData?.region || "");
      setValue("postCode", formData?.postCode?.toString() || "");
      setShowInsideRingroad(
        formData?.region === "kathmandu" || formData?.region === "lalitpur"
      );
      setIsContactPersonSame(formData?.samePatientInfo || false);
      setIsInsideRingroad(formData?.insideRingroad || false);
    }
  }, [formData]);

  const handleRadioButtonChange = (val) => {
    reset();
    setIsContactPersonSame(false);
    if (val === "Myself") {
      setValue("patientName", profile?.name || "");
      setValue("patientNumber", profile?.userName?.toString() || "");
      setValue("contactEmail", profile?.email || "");
      setValue("addressLine1", profile?.address_line1 || "");
      setValue("addressLine2", profile?.address_line2 || "");
      setValue("region", profile?.region || "");
      setValue("postCode", profile?.post_code?.toString() || "");
      setShowInsideRingroad(
        profile?.region === "kathmandu" || profile?.region === "lalitpur"
      );
    }
    setPatientType(val);
  };

  const handleIsContactPersonSame = useCallback((val) => {
    if (val) {
      setValue("contactName", getValues()?.patientName);
      setValue("contactNumber", getValues()?.patientNumber);
    } else {
      setValue("contactName", "");
      setValue("contactNumber", "");
    }

    setIsContactPersonSame(val);
  }, []);

  const handleInsideRingroadChange = () => {
    setIsInsideRingroad(!isInsideRingroad);
  };

  const handleNextButtonPress = (value) => {
    const formData = store?.homeTesting?.formData || {};
    setHomeTestingFormData({
      ...formData,
      ...value,
      contactEmail: value?.contactEmail?.trim(),
      patientType: patientType,
      contactName: isContactPersonSame
        ? value?.patientName
        : value?.contactName,
      contactNumber: isContactPersonSame
        ? value?.patientNumber
        : value?.contactNumber,
      samePatientInfo: isContactPersonSame,
      insideRingroad: isInsideRingroad,
    });
    const data = {
      eventType: "interactions", //views
      currentPage: "enter patient information/home medical test/np one",
      previousPage: "select doctor/home medical test/np one",
      profile: profile,
      formName: "Home Testing Form",
      cta: "Next",
      type: "other",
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
    navigation.navigate("SelectMedicalInstitution");
  };

  const handleExitPress = () => {
    if (!isLoggedIn) {
      actions({ type: "NUDGE_FLAG_ENABLED", payload: {} });
    }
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
        initial={2}
        final={6}
        exitHandler={handleExitPress}
      />

      <View
        style={[
          styles.container,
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
          // bounces={Platform === "ios" ? false : undefined}
        >
          <KeyboardAwareScrollView
            keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
          >
            <View style={styles.contentContainer}>
              <RadioButton
                title=" Medical Test For"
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

              <FontedText
                text="Medical report will be sent to this email."
                fontSize={12}
                fontFamily={assets?.fontFamily?.NotoSans?.Regular}
                color={assets?.darkgray}
                customTextStyle={{
                  lineHeignt: 17,
                  marginTop: 5,
                  marginBottom: 30,
                }}
              />

              <Text
                style={[assets?.fontStyles?.h3, { color: assets?.darkestgray }]}
              >
                Address for Home Testing
              </Text>

              <Text
                style={[
                  assets?.fontStyles?.body,
                  { color: assets?.darkestgray, marginTop: 10 },
                ]}
              >
                A medical assistant will visit you at this address to draw the
                required sample.
              </Text>

              <View style={styles.marginTop15}>
                <TextInputController
                  control={control}
                  testID="patientInformation-addressLine1-input"
                  accessibilityLabel="patientInformation-addressLine1-input"
                  placeHolder={"Address Line 1"}
                  errMsg={errors.addressLine1?.message}
                  returnKeyType="next"
                  onSubmitEditing={() => setFocus("addressLine2")}
                  fieldName="addressLine1"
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
                  testID="patientInformation-addressLine2-input"
                  accessibilityLabel="patientInformation-addressLine2-input"
                  placeHolder={"Address Line 2 (Optional)"}
                  errMsg={errors.addressLine2?.message}
                  fieldName="addressLine2"
                />
              </View>

              <View style={styles.marginTop15}>
                <Controller
                  control={control}
                  render={({ field: { onChange, value } }, ...props) => (
                    <DropDownInputModal
                      type="region"
                      label="City"
                      data={store?.homeTesting?.regionResponse?.data || []}
                      value={value}
                      onSelect={(val) => {
                        onChange(val?.slug || "");
                        setShowInsideRingroad(
                          val?.slug === "kathmandu" || val?.slug === "lalitpur"
                        );
                      }}
                      errMsg={errors.region?.message}
                      {...props}
                    />
                  )}
                  name="region"
                  rules={{
                    required: {
                      value: true,
                      message: "This field is required.",
                    },
                  }}
                />
              </View>

              {showInsideRingroad && (
                <View style={styles.marginTop15}>
                  <CheckBox
                    testID="checkbox-inside-ringroad"
                    accessibilityLabel="checkbox-inside-ringroad"
                    text="Inside Ringroad"
                    checked={isInsideRingroad}
                    onClick={handleInsideRingroadChange}
                  />
                </View>
              )}

              <View style={styles.marginTop15}>
                <TextInputController
                  control={control}
                  testID="patientInformation-postCode-input"
                  accessibilityLabel="patientInformation-postCode-input"
                  placeHolder={"Postcode"}
                  errMsg={errors.postCode?.message}
                  returnKeyType="next"
                  onSubmitEditing={() => setFocus("contactName")}
                  fieldName="postCode"
                />
              </View>

              <Text
                style={[
                  assets?.fontStyles?.h3,
                  { color: assets?.darkestgray, marginTop: 30 },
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
                    We will call you within
                    <Text
                      style={{ fontFamily: assets.fontFamily.NotoSans.Bold }}
                    >
                      {" "}
                      2 business days{" "}
                    </Text>
                    to confirm the timing. Please provide contact details.
                  </Text>
                </InfoCard>
              </View>

              <View style={styles.marginTop15}>
                <CheckBox
                  testID={"patientInformation-sameAs-checkbox"}
                  accessibilityLabel={"patientInformation-sameAs-checkbox"}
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
            const data = {
              eventType: "interactions", //views
              currentPage: "enter patient information/home medical test/np one",
              previousPage: "select doctor/home medical test/np one",
              profile: profile,
              formName: "Home Testing Form",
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
