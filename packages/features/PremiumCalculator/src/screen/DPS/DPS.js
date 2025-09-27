import React, { useState, useEffect, useRef } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  Text,
  View,
  Linking,
} from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { dpsSchema } from "./dps-schema";
import { HeaderWithSteps } from "@metlife-one/header";
import { RadioGroup, Radio } from "@metlife-one/customradiobutton";
import {
  InputCurrency,
  InputDropdownModal,
  InputDatePicker,
} from "@metlife-one/input";
import { Loader } from "@metlife-one/loader";
import { ServerErrorModal } from "@metlife-one/servererrormodal";
import { NoNetworkModal } from "@metlife-one/nonetworkmodal";
import { ExitModal } from "@metlife-one/exitmodal";
import { CardWithCheckbox } from "../../component/CardWithCheckbox";
import { MetLifeButton } from "@metlife-one/button";
import {
  postPremiumCalculator,
  getFormattedDate,
  getAge,
  KeyboardAwareScroll,
} from "../../util";
import { notification } from "../../../assets";
import { ENUMS } from "../../data/enums";
import { styles } from "./DPS.styles";
import { useAuth } from "@metlife-apac/react-hooks";
import moment from "moment";
import { leadGenAnalytics } from "@metlife-one/adobeanalytics";
import { xdmEdgeSendEvent } from "../../../../../commons/helper";

export const DPS = ({ navigation, route }) => {
  const { item } = route.params;
  const scrollRef = useRef(null);
  const { profile } = useAuth();

  const [showExitModal, setShowExitModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showNoNetwork, setShowNoNetwork] = useState(false);
  const [isDobSelected, setIsDobSelected] = useState(false);
  const [bottomErrorMessage, setBottomErrorMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [age, setAge] = useState(null);
  const [term, setTerm] = useState(11);
  const [selectedTerm, setSelectedTerm] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [personalAccidentCoverageGold, setPersonalAccidentCoverageGold] =
    useState(null);
  const [isCriticalIllnessSelected, setIsCriticalIllnessSelected] =
    useState(false);
  const [isFamilyProtectionSelected, setIsFamilyProtectionSelected] =
    useState(false);
  const [riderCriticalIllness, setRiderCriticalIllness] = useState(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset,
    formState,
    getValues,
  } = useForm({
    resolver: yupResolver(dpsSchema),
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    setShowErrorModal(false);
    setShowNoNetwork(false);
    const isConnected = (await NetInfo.fetch()).isConnected;
    const {
      dob,
      gender,
      planCode,
      policyCoverageAmount,
      personalAccidentCoverage,
      modeOfPremiumPayment,
      policyTerm,
    } = data;

    const formattedData = {
      planName: "FutureCare",
      dob: getFormattedDate(dob),
      gender,
      planCode: planCode?.value,
      policyCoverageAmount:
        planCode?.value === "Gold"
          ? policyCoverageAmount
          : personalAccidentCoverage,
      modeOfPremiumPayment: modeOfPremiumPayment?.value,
      policyTerm: policyTerm?.value,
      coverage: [
        {
          planCode: planCode?.value,
          typeCode: "FutureCare",
          coverageAmount:
            planCode?.value === "Gold"
              ? +policyCoverageAmount
              : +personalAccidentCoverage,
        },
        {
          typeCode: isCriticalIllnessSelected ? "CriticalIllness" : null,
          coverageAmount: isCriticalIllnessSelected
            ? +personalAccidentCoverageGold
            : null,
        },
        {
          typeCode: isFamilyProtectionSelected ? "FamilyProtection" : null,
        },
      ].filter((cov) => cov.typeCode !== null),
    };

    if (!isConnected) {
      setShowNoNetwork(true);
    } else if (!bottomErrorMessage && isConnected) {
      try {
        setIsLoading(true);
        const response = await postPremiumCalculator(formattedData);
        if (response) {
          // leadGenAnalytics("calculatePremium", profile, null, item.name);
          xdmEdgeSendEvent({
            eventType: "interactions", //views
            cta: item?.name + ":Calculate Premium",
            type: "other",
            currentPage:
              "fill coverage details:" + item?.name + "/premium calc/np one",
            previousPage: "select a plan/premium calc/np one",
            profile: profile,
            formName: item?.name + " Premium Calculator Form",
          });
          setIsLoading(false);
          navigation.navigate("DPSSummary", {
            planName: item.name,
            planIcon: item.icon,
            data: formattedData,
            response: response,
          });
        } else {
          throw new Error();
        }
      } catch (error) {
        setIsLoading(false);
        setShowErrorModal(true);
        // leadGenAnalytics("calculatePremiumError", profile, null, item.name);

        xdmEdgeSendEvent({
          eventType: "interactions", //views
          cta: item?.name + ":Calculate Premium",
          type: "other",
          currentPage:
            "fill coverage details:" + item?.name + "/premium calc/np one",
          errorMessage: bottomErrorMessage.toString(),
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
          previousPage: "select a plan/premium calc/np one",
          profile: profile,
          formName: item?.name + " Premium Calculator Form",
        });
      }
    } else {
      return;
    }
  };

  useEffect(() => {
    if (
      selectedPlan === "Gold" &&
      !isCriticalIllnessSelected &&
      !isFamilyProtectionSelected
    ) {
      // setBottomErrorMessage("You must select at least one rider");
    } else {
      setBottomErrorMessage(null);
    }
  }, [
    selectedPlan,
    isCriticalIllnessSelected,
    isFamilyProtectionSelected,
    errors,
  ]);

  useEffect(() => {
    if (
      (selectedPlan === "Gold" && !selectedTerm && !age) ||
      selectedPlan === "Silver"
    ) {
      setRiderCriticalIllness(null);
    } else if (selectedPlan === "Gold" && selectedTerm <= 12 && age <= 44) {
      setRiderCriticalIllness((+personalAccidentCoverageGold / 2).toString());
    } else {
      setRiderCriticalIllness((+personalAccidentCoverageGold / 4).toString());
    }
  }, [selectedPlan, selectedTerm, age, personalAccidentCoverageGold]);

  useEffect(() => {
    if (isSubmitSuccessful) {
      setIsCriticalIllnessSelected(false);
      setIsFamilyProtectionSelected(false);
      reset({
        ...getValues(),
        riderCriticalIllness: false,
        riderFamilyProtection: false,
      });
    }
  }, [reset, formState]);

  //User & default age setting
  const userProfileDate = profile?.dateOfBirth
    ? moment(profile?.dateOfBirth, "YYYY-DD-MM")
    : null;
  const calenderEntryDate = profile?.dateOfBirth
    ? moment(profile?.dateOfBirth, "YYYY-DD-MM").format("MM/DD/YYYY")
    : moment().subtract(30, "years").format("MM/DD/YYYY");

  useEffect(() => {
    xdmEdgeSendEvent({
      eventType: "views", //views
      currentPage:
        "fill coverage details:" + item?.name + "/premium calc/np one",
      previousPage: "select a plan/premium calc/np one",
      formName: item?.name + " Premium Calculator Form",
      profile: profile,
    });
    if (typeof profile?.dateOfBirth === "string") {
      setIsDobSelected(true);
    }
  }, []);

  return (
    <>
      {isLoading && <Loader />}
      <HeaderWithSteps
        title="Fill in coverage details"
        currentStep={2}
        finalStep={2}
        onPressBack={() => navigation.goBack()}
        onPressClose={() => setShowExitModal(true)}
      />
      <KeyboardAwareScroll ref={scrollRef}>
        {/* Coverage Section */}
        <View style={styles.containerWhite}>
          {/* Details */}
          <Text style={styles.textLabel}>Selected Plan</Text>
          <View style={styles.containerFlex}>
            <Text style={styles.textXL}>{item.name}</Text>
            <Image style={styles.icon} source={item.icon} />
          </View>
          <Text style={styles.textL}>Coverage Details</Text>

          {/* Details Section */}
          <View style={{ marginTop: 15 }}>
            <Controller
              name="dob"
              control={control}
              defaultValue={userProfileDate}
              render={({
                field: { ref, value, onChange },
                formState: { isDirty },
              }) => (
                <InputDatePicker
                  ref={ref}
                  value={value}
                  style={{ marginBottom: 20 }}
                  label="Date of Birth"
                  isError={errors?.dob ? true : false}
                  errorMessage={errors?.dob?.message}
                  onChange={(selectedDate) => {
                    setIsDobSelected(true);
                    setAge(getAge(selectedDate));
                    onChange(selectedDate);
                  }}
                  calenderStartDate={
                    isDirty && value !== null
                      ? moment(value).format("MM/DD/YYYY")
                      : calenderEntryDate
                  }
                />
              )}
            />
            <Text style={styles.textLabel}>Sex</Text>
            <Controller
              name="gender"
              control={control}
              render={({ field: { ref, value, onChange } }) => (
                <RadioGroup
                  style={{ marginTop: 5 }}
                  isError={errors?.gender ? true : false}
                  value={value}
                  onValueChange={(val) => onChange(val)}
                >
                  <Radio label="Male" value={ENUMS.GENDER.MALE} />
                  <Radio label="Female" value={ENUMS.GENDER.FEMALE} />
                </RadioGroup>
              )}
            />
          </View>

          {/* Select Plan */}
          <Controller
            name="planCode"
            control={control}
            render={({ field: { ref, value, onChange } }) => (
              <InputDropdownModal
                ref={ref}
                type="HalfScreen"
                style={{ marginTop: 15 }}
                label="Select a Plan Type"
                data={[
                  {
                    label: "Gold",
                    value: "Gold",
                  },
                  {
                    label: "Silver",
                    value: "Silver",
                  },
                ]}
                value={value}
                onChangeOption={(option) => {
                  setSelectedPlan(option.value);
                  onChange(option);
                }}
                isError={errors?.planCode ? true : false}
                errorMessage={errors?.planCode?.message}
              />
            )}
          />

          {selectedPlan && (
            <>
              <View style={{ marginTop: 20 }}>
                {selectedPlan === "Gold" && (
                  <>
                    <Controller
                      name="policyCoverageAmount"
                      control={control}
                      render={({ field: { ref, value, onChange } }) => (
                        <InputCurrency
                          ref={ref}
                          keyboardType="numeric"
                          label="Coverage Amount"
                          description="A minimum of Rs.120,000 to a maximum of Rs.15,000,000"
                          value={value}
                          onChangeText={(val) => {
                            setPersonalAccidentCoverageGold(
                              (+val * 2).toString()
                            );
                            onChange(val);
                          }}
                          isError={errors?.policyCoverageAmount ? true : false}
                          errorMessage={errors?.policyCoverageAmount?.message}
                        />
                      )}
                    />
                    <InputCurrency
                      style={{ marginTop: 15 }}
                      isDisabled
                      keyboardType="numeric"
                      label="Personal Accident Coverage"
                      value={personalAccidentCoverageGold}
                    />
                  </>
                )}
                {selectedPlan === "Silver" && (
                  <Controller
                    name="personalAccidentCoverage"
                    control={control}
                    render={({ field: { ref, value, onChange } }) => (
                      <InputCurrency
                        style={{ marginTop: 15 }}
                        ref={ref}
                        keyboardType="numeric"
                        label="Personal Accident Coverage"
                        description="A minimum of Rs.240,000 to a maximum of Rs.30,000,000"
                        value={value}
                        onChangeText={(val) => onChange(val)}
                        isError={
                          errors?.personalAccidentCoverage ? true : false
                        }
                        errorMessage={errors?.personalAccidentCoverage?.message}
                      />
                    )}
                  />
                )}

                {selectedPlan === "Gold" && (
                  <View style={styles.notificationContainer}>
                    <Image
                      style={styles.notificationIcon}
                      source={notification}
                    />
                    <View style={styles.notificationTextContainer}>
                      <Text style={styles.notificationText}>
                        Personal accident coverage will be{" "}
                        <Text
                          style={[
                            styles.notificationText,
                            styles.notificationTextBold,
                          ]}
                        >
                          auto calculate after the coverage amount is filled.
                        </Text>
                      </Text>
                    </View>
                  </View>
                )}
                <Controller
                  name="modeOfPremiumPayment"
                  control={control}
                  render={({ field: { ref, value, onChange } }) => (
                    <InputDropdownModal
                      ref={ref}
                      type="HalfScreen"
                      style={{ marginTop: 15 }}
                      label="Mode of Premium Payment"
                      data={[
                        {
                          label: "Annual",
                          value: ENUMS.MODE_OF_PREMIUM_PAYMENT.ANNUALLY,
                        },
                        {
                          label: "Semi-Annual",
                          value: ENUMS.MODE_OF_PREMIUM_PAYMENT.SEMI_ANNUALLY,
                        },
                        {
                          label: ENUMS.MODE_OF_PREMIUM_PAYMENT.QUARTERLY,
                          value: ENUMS.MODE_OF_PREMIUM_PAYMENT.QUARTERLY,
                        },
                      ]}
                      value={value}
                      onChangeOption={(option) => onChange(option)}
                      isError={errors?.modeOfPremiumPayment ? true : false}
                      errorMessage={errors?.modeOfPremiumPayment?.message}
                    />
                  )}
                />
                <Controller
                  name="policyTerm"
                  control={control}
                  render={({ field: { ref, value, onChange } }) => (
                    <InputDropdownModal
                      ref={ref}
                      style={{ marginTop: 15 }}
                      label="Policy Term"
                      data={
                        isDobSelected
                          ? new Array(term).fill().map((d, i) => ({
                              label: `${i + 10} Years`,
                              value: i + 10,
                            }))
                          : null
                      }
                      value={value}
                      onChangeOption={(option) => {
                        onChange(option);
                        setSelectedTerm(option.value);
                      }}
                      isError={errors?.policyTerm ? true : false}
                      errorMessage={errors?.policyTerm?.message}
                      customContent={
                        !isDobSelected && (
                          <View
                            style={{ paddingHorizontal: 16, marginTop: 10 }}
                          >
                            <Text style={styles.textCustomContent}>
                              Please enter Date of Birth before selecting Policy
                              Term
                            </Text>
                          </View>
                        )
                      }
                    />
                  )}
                />
              </View>
            </>
          )}
        </View>

        {/* Rider Section */}
        {selectedPlan === "Gold" && (
          <>
            <View style={styles.containerDefault}>
              <Text style={styles.textL}>
                Choose Additional Benefit Rider(s)
              </Text>
              <Text style={(styles.textLabel, { marginTop: 6 })}>
                Choose one or multiple
              </Text>

              {/* Rider 01 */}
              <Controller
                name="riderCriticalIllness"
                control={control}
                render={({ field: { ref, value, onChange } }) => (
                  <CardWithCheckbox
                    ref={ref}
                    style={{ marginTop: 15 }}
                    title="Critical Illness"
                    buttonText={null}
                    description="Provides Coverage against 7 Critical diseases."
                    onCheck={(checked) => {
                      setIsCriticalIllnessSelected(checked);
                      onChange(checked);
                    }}
                    isChecked={value}
                  >
                    <InputCurrency
                      label="Coverage Amount"
                      value={value ? riderCriticalIllness : null}
                      isDisabled
                    />
                  </CardWithCheckbox>
                )}
              />

              {/* Rider 02 */}
              <Controller
                name="riderFamilyProtection"
                control={control}
                render={({ field: { ref, value, onChange } }) => (
                  <CardWithCheckbox
                    ref={ref}
                    style={{ marginTop: 15 }}
                    title="Family Protection"
                    buttonText={null}
                    description="Provides Waiver of Premium in case of Permanent & Total Disability due to accident or sickness."
                    onCheck={(checked) => {
                      setIsFamilyProtectionSelected(checked);
                      onChange(checked);
                    }}
                    isChecked={value}
                  >
                    <Text style={styles.familyProtectionRiderText}>
                      The coverage amount will be shown after premium
                      calculation.
                    </Text>
                  </CardWithCheckbox>
                )}
              />
            </View>
          </>
        )}
        {/* Calculate Premium Button */}
        <View style={styles.buttonContainer}>
          <MetLifeButton
            isFullWidth
            text="Calculate Premium"
            onPress={handleSubmit(onSubmit, (error, ess) => {
              const data = {
                eventType: "interactions", //views
                profile: profile,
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
                cta: item?.name + ":Calculate Premium",
                formName: item?.name + " Premium Calculator Form",
                type: "other",
                currentPage:
                  "fill coverage details:" +
                  item?.name +
                  "/premium calc/np one",
                previousPage: "select a plan/premium calc/np one",
              };
              xdmEdgeSendEvent(data);
            })}
          />
        </View>
      </KeyboardAwareScroll>
      <ExitModal
        isVisible={showExitModal}
        onPressClose={() => setShowExitModal(false)}
        onPressBackdrop={() => setShowExitModal(false)}
        onPressPrimaryButton={() => navigation.goBack()}
        onPressSecondaryButton={() => setShowExitModal(false)}
      />
      <ServerErrorModal
        isVisible={showErrorModal}
        onPressClose={() => setShowErrorModal(false)}
        onPressBackdrop={() => showErrorModal(false)}
        onPressPrimaryButton={handleSubmit(onSubmit)}
        onPressSecondaryButton={() => Linking.openURL("tel:+97715970166")}
      />
      <NoNetworkModal
        isVisible={showNoNetwork}
        onPressClose={() => setShowNoNetwork(false)}
        onPressBackdrop={() => setShowNoNetwork(false)}
        onPress={handleSubmit(onSubmit)}
      />
    </>
  );
};
