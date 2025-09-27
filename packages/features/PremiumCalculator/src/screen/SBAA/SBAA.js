import React, { useState, useEffect, useRef } from "react";
import { Image, ScrollView, Text, View } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { getAge, KeyboardAwareScroll } from "../../util";
import { HeaderWithSteps } from "@metlife-one/header";
import { RadioGroup, Radio } from "@metlife-one/customradiobutton";
import {
  Input,
  InputDropdownModal,
  InputDatePicker,
  InputCurrency,
} from "@metlife-one/input";
import { postPremiumCalculator, getFormattedDate } from "../../util";
import { CardWithCheckbox } from "../../component/CardWithCheckbox";
import { CardWithCheckboxInput } from "../../component/CardWithCheckboxInput/CardWithCheckboxInput";
import { MetLifeButton } from "@metlife-one/button";
import { styles } from "./SBAA.styles";
import { sbaaSchema } from "./sbaa-schema";
import moment, { months } from "moment";
import { ENUMS } from "../../data/enums";
import { ExitModal } from "@metlife-one/exitmodal";
import { NoNetworkModal } from "@metlife-one/nonetworkmodal";
import { Loader } from "@metlife-one/loader";
import Toast from "react-native-toast-message";
import { useAuth } from "@metlife-apac/react-hooks";
import { RiderLimitCheck } from "../../util";
import { leadGenAnalytics } from "@metlife-one/adobeanalytics";
import { xdmEdgeSendEvent } from "../../../../../commons/helper";

export const SBAA = ({ navigation, route }) => {
  const { item } = route.params;
  const [amount, setAmount] = useState();
  const [showExitModal, setShowExitModal] = useState(false);
  const [showNoNetwork, setShowNoNetwork] = useState(false);
  const [isWaiverPremiumChecked, setIsWaiverPremiumChecked] = useState(false);
  const [isDateSelected, setIsDateSelected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { profile } = useAuth();

  const [term, setTerm] = useState([
    {
      label: "10 Years",
      value: 10,
    },
    {
      label: "15 Years",
      value: 15,
    },
    {
      label: "20 Years",
      value: 20,
    },
    {
      label: "25 Years",
      value: 25,
    },
    {
      label: "30 Years",
      value: 30,
    },
  ]);

  const scrollRef = useRef(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isDirty, touchedFields },
    reset,
    getValues,
  } = useForm({
    resolver: yupResolver(sbaaSchema),
    shouldFocusError: true,
    mode: "onChange",
  });

  //API handling and submit here
  const onSubmit = async (data) => {
    setShowNoNetwork(false);
    const isConnected = (await NetInfo.fetch()).isConnected;
    const formData = data;
    const { dob, ...rest } = data;
    const age = getAge(data.dob, "years");
    const dobFormated = moment(dob).format("YYYY-MM-DD");
    //axios call
    const coverageArray = () => {
      let arr = [
        {
          coverageAmount: formData.coverageAmount,
          typeCode: ENUMS.TYPE_CODE.SBAA.SBAA,
        },
      ];
      if (formData.personalAccidentRider === true) {
        arr.push({
          coverageAmount: RiderLimitCheck(formData.coverageAmount, "15000000"),
          typeCode: ENUMS.TYPE_CODE.SBAA.PERSONAL_ACCIDENT,
        });
      }
      if (formData.accidentalDeathRider === true) {
        arr.push({
          coverageAmount: RiderLimitCheck(formData.coverageAmount, "1000000"),
          typeCode: ENUMS.TYPE_CODE.SBAA.ACCIDENTAL_DEATH_BENEFIT,
        });
      }
      if (formData.LifetimeIncomeRider.typeCode !== null) {
        arr.push({
          coverageAmount: formData.LifetimeIncomeRider.coverageAmount,
          typeCode: ENUMS.TYPE_CODE.SBAA.LIFETIME_INCOME,
        });
      }
      if (formData.waiverPremiumRider === true) {
        arr.push({
          typeCode: ENUMS.TYPE_CODE.SBAA.WAIVER_RIDER,
        });
      }

      return arr;
    };

    const formattedData = {
      dob: dobFormated,
      gender: formData.sex,
      policyCoverageAmount: formData.coverageAmount,
      modeOfPremiumPayment: formData.modeOfPremiumPayment.value,
      policyTerm: formData.policyTerm.value,
      planName: "SBAA",
      coverage: coverageArray(),
      insuredDetails: [
        {
          dob: dobFormated,
          gender: formData.sex,
          typeCode: "Insured",
        },
      ],
    };

    if (!isConnected) {
      setShowNoNetwork(true);
    } else {
      try {
        setIsLoading(true);
        const response = await postPremiumCalculator(formattedData);
        if (response.status !== 200) {
          setIsLoading(false);
          leadGenAnalytics("calculatePremiumError", profile, null, item.name);
        }
        setIsLoading(false);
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
        navigation.navigate("SBAASummary", {
          planName: item.name,
          age,
          icon: item.icon,
          mode: formData.modeOfPremiumPayment,
          policyTerm: formData.policyTerm,
          data: rest,
          LIR: formData.LifetimeIncomeRider.typeCode !== null ? true : false,
          response: response,
        });
      } catch (error) {
        if (error) {
          setIsLoading(false);
          Toast.show({
            type: "error",
            visibilityTime: 8000,
            text1: "Error contacting server. Please try again later",
            position: "top",
          });
        }
        xdmEdgeSendEvent({
          eventType: "interactions", //views
          cta: item?.name + ":Calculate Premium",
          type: "other",
          currentPage:
            "fill coverage details:" + item?.name + "/premium calc/np one",
          errorMessage: "Error contacting server. Please try again later",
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
    }
  };

  useEffect(() => {
    if (errors.length <= 0 && scrollRef.current) {
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    }
  }, [errors]);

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
      profile: profile,
      formName: item?.name + " Premium Calculator Form",
    });
    if (typeof profile?.dateOfBirth === "string") {
      setIsDateSelected(true);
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
            <Text style={[styles.textXL, { marginRight: 20, flex: 10 }]}>
              {item.name}
            </Text>
            <Image style={[styles.icon, { flex: 1 }]} source={item.icon} />
          </View>
          <Text style={styles.textL}>Coverage Details</Text>

          {/* Parent Section */}
          <View style={{ marginTop: 0 }}>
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
                  style={{ marginTop: 15, marginBottom: 20 }}
                  label="Date of Birth"
                  isError={errors?.dob ? true : false}
                  errorMessage={errors?.dob?.message}
                  onChange={(selectedDate) => {
                    onChange(selectedDate);
                    setIsDateSelected(true);
                    const age = getAge(selectedDate, "years");
                    setTerm(term.filter((t) => t.value + age <= 80));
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
              name="sex"
              control={control}
              render={({ field: { ref, value, onChange } }) => (
                <RadioGroup
                  style={{ marginTop: 5 }}
                  isError={errors?.sex ? true : false}
                  errorMessage={errors?.sex?.message}
                  value={value}
                  onValueChange={(val) => {
                    onChange(val);
                  }}
                >
                  <Radio label="Male" value="1" />
                  <Radio label="Female" value="2" />
                </RadioGroup>
              )}
            />
          </View>

          {/* Input Section */}
          <View style={{ marginTop: 20 }}>
            <Controller
              name="coverageAmount"
              control={control}
              render={({ field: { ref, value, onChange } }) => (
                <InputCurrency
                  ref={ref}
                  keyboardType="number-pad"
                  label="Coverage Amount"
                  description="A minimum of Rs.50,000 to a maximum of Rs.50,000,000"
                  value={value}
                  onChangeText={(val) => {
                    onChange(val);
                    setAmount(val);
                  }}
                  isError={errors?.coverageAmount ? true : false}
                  errorMessage={errors?.coverageAmount?.message}
                />
              )}
            />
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
                    { label: "Annual", value: "annually" },
                    { label: "Semi-Annual", value: "semi-annually" },
                    { label: "Quarterly", value: "quarterly" },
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
                  type="HalfScreen"
                  style={{ marginTop: 15 }}
                  label="Policy Term"
                  data={isDateSelected === true ? term : null}
                  value={
                    isDateSelected === false
                      ? { label: null, value: null }
                      : value
                  }
                  onChangeOption={(option) => onChange(option)}
                  isError={errors?.policyTerm ? true : false}
                  errorMessage={errors?.policyTerm?.message}
                  customContent={
                    !isDateSelected && (
                      <View style={{ paddingHorizontal: 16, marginTop: 10 }}>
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
        </View>

        {/* Rider Section */}
        <View style={styles.containerDefault}>
          <Text style={styles.textL}>Choose Additional Benefit Rider(s)</Text>
          <Text style={(styles.textLabel, { marginTop: 6 })}>
            Select one or multiple
          </Text>

          {/* Rider 01 */}
          <Controller
            name="personalAccidentRider"
            control={control}
            render={({ field: { ref, value, onChange } }) => (
              <CardWithCheckbox
                buttonText={null}
                ref={ref}
                style={{ marginTop: 15 }}
                title="Personal Accident"
                description="Provides additional benefit due to accidental death /permanent disability within policy term"
                onCheck={(checked) => onChange(checked)}
                isChecked={value}
                isDisabled={!amount}
              >
                <InputCurrency
                  label="Coverage Amount"
                  value={value ? RiderLimitCheck(amount, "15000000") : null}
                  isTextFieldDisabled
                />
              </CardWithCheckbox>
            )}
          />

          {/* Rider 02 */}
          <Controller
            name="accidentalDeathRider"
            control={control}
            render={({ field: { ref, value, onChange } }) => (
              <CardWithCheckbox
                buttonText={null}
                ref={ref}
                style={{ marginTop: 15 }}
                title="Accidental Death Benefit"
                description="Additional sum paid in case of insured's accidental death"
                onCheck={(checked) => onChange(checked)}
                isChecked={value}
                isDisabled={!amount}
              >
                <InputCurrency
                  label="Coverage Amount"
                  value={value ? RiderLimitCheck(amount, "1000000") : null}
                  isTextFieldDisabled
                />
              </CardWithCheckbox>
            )}
          />

          {/* Rider 03 */}
          <Controller
            control={control}
            name="LifetimeIncomeRider"
            render={({ field: { value, onChange } }) => (
              <CardWithCheckboxInput
                style={{ marginTop: 15 }}
                title="Life Time Income"
                description="Lifetime monthly income with a 20-year minimum guarantee"
                buttonText={null}
                value={"LifeTimeIncomeRider"}
                onChange={(cardValue, inputValue) => {
                  onChange({
                    typeCode: cardValue,
                    coverageAmount: Number(inputValue),
                  });
                }}
                inputLabel="Coverage Amount"
                //  inputDescription="A minimum of Rs.1,500 to a maximum of Rs.40,000" //Removed in MVP1
                isInputError={errors?.LifetimeIncomeRider ? true : false}
                inputErrorMessage={
                  errors?.LifetimeIncomeRider?.coverageAmount?.message
                }
              />
            )}
          />

          {/* Rider 04 */}
          <Controller
            name="waiverPremiumRider"
            control={control}
            render={({ field: { ref, value, onChange } }) => (
              <CardWithCheckbox
                style={{ marginTop: 15 }}
                title="Waiver of Premium Rider"
                description="Waive premium in case of permanent disability due to sickness or accident"
                onCheck={(checked) => onChange(checked)}
                isChecked={value}
                buttonText={null}
              >
                <Text style={styles.familyProtectionRiderText}>
                  The coverage amount will be shown after premium calculation
                </Text>
              </CardWithCheckbox>
            )}
          />
        </View>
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
                type: "other",
                currentPage:
                  "fill coverage details:" +
                  item?.name +
                  "/premium calc/np one",
                previousPage: "select a plan/premium calc/np one",
                formName: item?.name + " Premium Calculator Form",
              };
              xdmEdgeSendEvent(data);
            })}
          />
        </View>
        <ExitModal
          isVisible={showExitModal}
          onPressClose={() => setShowExitModal(false)}
          onPressBackdrop={() => setShowExitModal(false)}
          onPressPrimaryButton={() => navigation.goBack()}
          onPressSecondaryButton={() => setShowExitModal(false)}
        />
        <NoNetworkModal
          isVisible={showNoNetwork}
          onPressClose={() => setShowNoNetwork(false)}
          onPressBackdrop={() => setShowNoNetwork(false)}
          onPress={handleSubmit(onSubmit)}
        />
      </KeyboardAwareScroll>
    </>
  );
};
