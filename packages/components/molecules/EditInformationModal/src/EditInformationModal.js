import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  // Modal,
  Platform,
  Keyboard,
  ScrollView,
} from "react-native";
import { useKeyboard } from "@react-native-community/hooks";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { Controller, useForm } from "react-hook-form";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import RNModal from "react-native-modal";

import { TextInputController } from "@metlife-one/textinputcontroller";
import * as validators from "@metlife-one-nepal/validators";
import { FontedText } from "@metlife-one/fontedtext";
import * as assets from "@metlife-one/assets";
import { DropDownInputModal } from "@metlife-one/dropdowninputmodal";

import styles from "./EditInformationModalStyles";
import { Button } from "@metlife-one/button/src";
import close from "../assets/icons/close/close.png";
import { InfoCard } from "@metlife-one/infocard";
import { ValidationModal } from "@metlife-one/validationmodal";

/**
 * @function EditInformationModal design used  to edit details informations of patients.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const EditInformationModal = ({
  showModal = false,
  clickHandler,
  title = "Patient Information",
  isPatientInfo = false,
  isContactInfo = false,
  defaultValues = {
    patientName: "",
    patientNumber: "",
    contactEmail: "",
    addressLine1: "",
    addressLine2: "",
    contactName: "",
    contactNumber: "",
    contactEmail1: "",
    region: "",
  },
  onSaveButtonPress,
  hasDeliveryAddress = false,
  type = "",
  hasEmailInfo = false,
  hasContactEmail = false,
  continueHandler = () => {},
}) => {
  const { keyboardHeight } = useKeyboard();

  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  const [showValidationModal, setShowValidationModal] = useState(false);

  const handleContinueBtn = () => {
    setShowValidationModal(false);
    continueHandler();
    // navigation.navigate("PatientInformation");
  };

  const {
    control,
    handleSubmit,
    setFocus,
    formState: { errors },
    getValues,
    setValue,
    reset,
  } = useForm({
    mode: "onSubmit",
    defaultValues: {
      patientName: "",
      patientNumber: "",
      contactEmail: "",
      addressLine1: "",
      addressLine2: "",
      contactName: "",
      contactNumber: "",
      contactEmail1: "",
      region: "",
    },
  });

  useEffect(() => {
    if (defaultValues) {
      reset(); //TODO Unit test Warning: Maximum update depth exceeded
      setValue("patientName", defaultValues?.patientName || "");
      setValue("patientNumber", defaultValues?.patientNumber || "");
      setValue("contactEmail", defaultValues?.contactEmail || "");
      setValue("addressLine1", defaultValues?.addressLine1 || "");
      setValue("addressLine2", defaultValues?.addressLine2 || "");
      setValue("contactName", defaultValues?.contactName || "");
      setValue("contactNumber", defaultValues?.contactNumber || "");
      setValue("contactEmail1", defaultValues?.contactEmail1 || "");
      setValue("region", defaultValues?.region || "");
    }
  }, [defaultValues]);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      (_) => {
        setIsKeyboardVisible(true);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      (_) => {
        setIsKeyboardVisible(false);
      }
    );

    const keyboardWillShowListener = Keyboard.addListener(
      "keyboardWillShow",
      (_) => {
        setIsKeyboardVisible(true);
      }
    );
    const keyboardWillHideListener = Keyboard.addListener(
      "keyboardWillHide",
      (_) => {
        setIsKeyboardVisible(false);
      }
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
      keyboardWillShowListener.remove();
      keyboardWillHideListener.remove();
    };
  }, []);

  const handleSaveButtonPress = (values) => {
    onSaveButtonPress(values);
  };

  const renderForm = () => {
    return (
      <>
        {isPatientInfo && (
          <View>
            <View style={styles.top}>
              <TextInputController
                control={control}
                testID="editInformationModal-patientname-input"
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

            <View style={styles.top}>
              <TextInputController
                control={control}
                testID="editInformationModal-patientnumber-input"
                placeHolder={"Contact Number"}
                errMsg={errors.patientNumber?.message}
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

            <View style={styles.top}>
              <TextInputController
                control={control}
                testID="editInformationModal-patientcontact-input"
                placeHolder={"Contact Email"}
                errMsg={errors.contactEmail?.message}
                returnKeyType="next"
                onSubmitEditing={() => setFocus("addressLine1")}
                fieldName="contactEmail"
                validationRules={{
                  required: {
                    value: true,
                    message: "This field is required.",
                  },
                  validate: (v) => {
                    const newValue = v.trim();
                    if (!validators.isEmail(newValue)) {
                      return "Please provide a valid email address.";
                    }
                  },
                }}
              />
            </View>

            {hasEmailInfo && (
              <FontedText
                text="Medical report will be sent to this email."
                fontSize={12}
                fontFamily={assets?.fontFamily?.NotoSans?.Regular}
                color={assets?.darkgray}
                customTextStyle={{
                  lineHeignt: 17,
                  marginVertical: 5,
                }}
              />
            )}

            {hasDeliveryAddress && (
              <>
                <View style={styles.top}>
                  <Text style={styles.modalTitle}>{"Delivery Address"}</Text>
                </View>
                <View style={styles.top}>
                  <InfoCard>
                    <Text
                      style={[
                        assets?.fontStyles?.secondary,
                        { color: assets?.textDarkColor, lineHeight: 19 },
                      ]}
                    >
                      Changing your address will affect the{"\n"}delivery fee.
                      Save to reflect the updated{"\n"}delivery fee.
                    </Text>
                  </InfoCard>
                </View>

                <View style={styles.top}>
                  <TextInputController
                    control={control}
                    testID="editInformationModal-patientAddress1-input"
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

                <View style={styles.top}>
                  <TextInputController
                    control={control}
                    testID="editInformationModal-patientAddress2-input"
                    placeHolder={"Address Line 2 (Optional)"}
                    fieldName="addressLine2"
                  />
                </View>
                <View style={styles.top}>
                  <TextInputController
                    editable={false}
                    showRightTxt={true}
                    onPressRightTxt={() => setShowValidationModal(true)}
                    control={control}
                    testID="editInformationModal-region-input"
                    placeHolder={"Region"}
                    fieldName="Region A"
                  />
                </View>

                <ValidationModal
                  showModal={showValidationModal}
                  height={hp(37)}
                  clickHandler={() => setShowValidationModal(false)}
                  title="Do you want to change your region?"
                  primaryButtonText="Continue"
                  secondaryButtonText="Exit"
                  onPrimaryButtonPress={handleContinueBtn}
                  onSecondaryButtonPress={() => setShowValidationModal(false)}
                >
                  <Text
                    style={[
                      assets.fontStyles.body,
                      { color: assets.darkestgray, marginTop: 10 },
                    ]}
                  >
                    You will be redirected to
                    <Text
                      style={{ fontFamily: assets.fontFamily.NotoSans.Bold }}
                    >
                      {""} Step 2, Enter patient's information {""}
                    </Text>
                    to change the region.
                  </Text>
                </ValidationModal>

                {/* <View style={styles.top}>
                  <Controller
                    control={control}
                    render={({ field: { onChange, value } }, ...props) => (
                      <DropDownInputModal
                        type="region"
                        label="City"
                        value={value}
                        onSelect={(val) => onChange(val?.slug || "")}
                        errMsg={errors.region?.message}
                        disabled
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

                <View style={styles.top}>
                  <FontedText
                    text="To change your city, please go to Step 2: Enter
                          patient’s information page."
                    fontFamily={assets.fontFamily.NotoSans.Regular}
                    color={assets.neutralDarkestColor}
                    fontSize={12}
                    lineHeignt={17}
                  />
                </View> */}
              </>
            )}
          </View>
        )}

        {isContactInfo && (
          <View>
            <View style={styles.top}>
              <TextInputController
                control={control}
                testID="editInformationModal-contactname-input"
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

            <View style={styles.top}>
              <TextInputController
                control={control}
                testID="editInformationModal-contactnumber-input"
                placeHolder={"Contact Number"}
                keyboardType={"number-pad"}
                errMsg={errors.contactNumber?.message}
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

            {hasContactEmail && (
              <View style={styles.top}>
                <TextInputController
                  control={control}
                  testID="editInformationModal-contactnumber-input"
                  placeHolder={"Contact Email"}
                  keyboardType={"number-pad"}
                  errMsg={errors.contactEmail1?.message}
                  fieldName="contactEmail1"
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
            )}
          </View>
        )}
      </>
    );
  };

  return (
    <RNModal
      style={{ margin: 0, justifyContent: "flex-end" }}
      isVisible={showModal}
      statusBarTranslucent={true}
      backdropTransitionOutTiming={0}
      onBackdropPress={clickHandler}
      onBackButtonPress={clickHandler}
    >
      <View
        style={[
          {
            height: type === "fullscreen" ? "90%" : "auto",

            backgroundColor: "white",
            borderTopLeftRadius: wp(5),
            borderTopRightRadius: wp(5),
            paddingHorizontal: wp(4),
          },
          type !== "fullscreen" && {
            paddingBottom: isKeyboardVisible ? keyboardHeight : 0,
          },
        ]}
      >
        <View
          style={{
            flexDirection: "row",
            paddingVertical: wp(6),
          }}
        >
          <View style={{ flex: 0.1 }} />

          <View
            style={{
              flex: 0.8,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ color: "black" }}>Edit</Text>
          </View>

          <View
            style={{
              flex: 0.1,
              alignItems: "flex-end",
            }}
          >
            <TouchableOpacity
              testID="customModal-close-btn"
              onPress={clickHandler}
              hitSlop={{ top: 5, left: 5, bottom: 5, right: 5 }}
            >
              <Image source={close} style={styles.closeIcon} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.lineStyle} />

        <View style={styles.top}>
          <Text style={styles.modalTitle}>{title}</Text>
        </View>

        {type === "fullscreen" ? (
          <KeyboardAwareScrollView
            keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
            scrollEnabled
            showsVerticalScrollIndicator={false}
            enableOnAndroid={true}
          >
            {renderForm()}
          </KeyboardAwareScrollView>
        ) : (
          <View style={{ maxHeight: hp(32) }}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {renderForm()}
            </ScrollView>
          </View>
        )}

        <Button
          testID="editInformationModal-save-btn"
          text="Save"
          onPress={handleSubmit(handleSaveButtonPress)}
          primary={true}
          whiteReversed={false}
          style={{
            marginHorizontal: wp(4),
            marginTop: wp(5),
            marginBottom: wp(6),
          }}
        />
      </View>
    </RNModal>
  );
};

EditInformationModal.propTypes = {
  title: PropTypes.string,
  onPress: PropTypes.func,
  isPatientInfo: PropTypes.bool,
  isContactInfo: PropTypes.bool,
  defaultValues: PropTypes.object,
  onSaveButtonPress: PropTypes.func,
  hasDeliveryAddress: PropTypes.bool,
  type: PropTypes.string,
  hasEmailInfo: PropTypes.bool,
  continueHandler: PropTypes.func,
};

export default EditInformationModal;
