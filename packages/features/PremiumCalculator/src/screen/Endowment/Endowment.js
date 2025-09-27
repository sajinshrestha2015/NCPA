import React, { useState, useEffect, useRef } from "react";
import {
  Image,
  ScrollView,
  Text,
  View,
  Dimensions,
  Linking,
} from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { lifecareSchema } from "./Endowment-schema";
import { HeaderWithSteps } from "@metlife-one/header";
import { RadioGroup, Radio } from "@metlife-one/customradiobutton";
import { RiderLimitCheck } from "../../util";
import {
  InputCurrency,
  InputDropdownModal,
  InputDatePicker,
} from "@metlife-one/input";
import { Loader } from "@metlife-one/loader";
import { ServerErrorModal } from "@metlife-one/servererrormodal";
import { NoNetworkModal } from "@metlife-one/nonetworkmodal";
import { ExitModal } from "@metlife-one/exitmodal";
import { CardWithCheckboxInput } from "../../component/CardWithCheckboxInput/CardWithCheckboxInput";
import { MetLifeButton } from "@metlife-one/button";
import { postPremiumCalculator, getFormattedDate } from "../../util";
import { ENUMS } from "../../data/enums";
import { styles } from "./Endowment.styles";
import { useAuth } from "@metlife-apac/react-hooks";
import moment from "moment";
import { getAge, KeyboardAwareScroll } from "../../util";
import { leadGenAnalytics } from "@metlife-one/adobeanalytics";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
import { CardWithCheckbox } from "../../component/CardWithCheckbox";

export const Endowment = ({ navigation, route }) => {
  const { item } = route.params;
  const [amount, setAmount] = useState();
  const scrollRef = useRef(null);

  const { profile } = useAuth();
  const [showExitModal, setShowExitModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showNoNetwork, setShowNoNetwork] = useState(false);
  const [gender, setGender] = useState(null);
  const [isDobSelected, setIsDobSelected] = useState(false);
  const [isBraveSelected, setIsBraveSelected] = useState(false);
  const [isBeautifulSelected, setIsBeautifulSelected] = useState(false);
  const [bottomErrorMessage, setBottomErrorMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  //User & default age setting
  const userProfileDate = profile?.dateOfBirth
    ? moment(profile?.dateOfBirth, "YYYY-DD-MM")
    : null;
  const calenderEntryDate = profile?.dateOfBirth
    ? moment(profile?.dateOfBirth, "YYYY-DD-MM").format("MM/DD/YYYY")
    : moment().subtract(30, "years").format("MM/DD/YYYY");

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(lifecareSchema),
    mode: "onChange",
  });
  const theTerm = [
    {
      label: "10 Years",
      value: 10,
    },
    {
      label: "15 Years",
      value: 15,
    },
    {
      label: "16 Years",
      value: 16,
    },
    {
      label: "17 Years",
      value: 17,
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
    {
      label: "at age 55",
      value: "<55",
    },
    {
      label: "at age 60",
      value: "<60",
    },
    {
      label: "at age 65",
      value: "<65",
    },
  ];
  const [term, setTerm] = useState(theTerm);

  const onSubmit = async (data) => {
    setShowErrorModal(false);
    setShowNoNetwork(false);
    const isConnected = (await NetInfo.fetch()).isConnected;
    const formData = data;
    const {
      dob,
      gender,
      policyCoverageAmount,
      modeOfPremiumPayment,
      policyTerm,
      personalAccidentRider,
      accidentalDeathRider,
      waiverPremiumRider,
    } = data;

    const coverageArray = () => {
      let arr = [
        {
          coverageAmount: formData.policyCoverageAmount,
          typeCode: ENUMS.TYPE_CODE.ENDOWMENT.ENDOWMENT,
        },
      ];
      if (formData.personalAccidentRider === true) {
        arr.push({
          coverageAmount: RiderLimitCheck(
            formData.policyCoverageAmount,
            "10000000"
          ),
          typeCode: ENUMS.TYPE_CODE.ENDOWMENT.PERSONAL_ACCIDENT,
        });
      }
      if (formData.accidentalDeathRider === true) {
        arr.push({
          coverageAmount: RiderLimitCheck(
            formData.policyCoverageAmount,
            "1000000"
          ),
          typeCode: ENUMS.TYPE_CODE.ENDOWMENT.ACCIDENTAL_DEATH_BENEFIT,
        });
      }
      if (formData.waiverPremiumRider === true) {
        arr.push({
          typeCode: ENUMS.TYPE_CODE.ENDOWMENT.WAIVER_RIDER,
        });
      }

      return arr;
    };
    const age = moment().diff(dob, "years");
    const getActualTerm = (term) => {
      if (typeof term == "string") {
        const actualTerm = parseInt(term.replace("<", "")) - age;
        console.log(actualTerm, "actualTerm");
        return actualTerm;
      } else {
        return term;
      }
    };
    const formattedData = {
      planName: ENUMS.PLAN_NAME.ENDOWMENT.NAME,
      dob: getFormattedDate(dob),
      gender,
      policyCoverageAmount,
      modeOfPremiumPayment: modeOfPremiumPayment?.value,
      policyTerm: getActualTerm(policyTerm?.value),
      coverage: coverageArray(),
      insuredDetails: [
        {
          dob: getFormattedDate(dob),
          gender: gender,
          typeCode: ENUMS.TYPE_CODE.ENDOWMENT.INSURED,
        },
      ],
    };

    if (!isConnected) {
      setShowNoNetwork(true);
    } else if (!bottomErrorMessage && isConnected) {
      try {
        setIsLoading(true);
        const response = await postPremiumCalculator(formattedData);
        console.log(response);
        if (response) {
          // leadGenAnalytics("calculatePremium", profile, null, item.name);
          xdmEdgeSendEvent({
            eventType: "interactions", //views
            cta: item?.name + ":Calculate Premium",
            type: "other",
            currentPage:
              "fill coverage details:" + item?.name + "/premium calc/np one",
            previousPage: "select a plan/premium calc/np one",
            formName: item?.name + " Premium Calculator Form",
            profile: profile,
          });
          setIsLoading(false);
          navigation.navigate("EndowmentSummary", {
            planName: item.name,
            planIcon: item.icon,
            data: {
              ...formattedData,
              modeOfPremiumPayment,
              coverageAmount: policyCoverageAmount,
              personalAccidentRider,
              accidentalDeathRider,
              waiverPremiumRider,
            },
            response: response,
            age,
            icon: item.icon,
            mode: formData.modeOfPremiumPayment,
            policyTerm: formData.policyTerm,
          });
        } else {
          throw new Error();
        }
      } catch (error) {
        setIsLoading(false);
        // leadGenAnalytics("calculatePremiumError", profile, null, item.name);
        xdmEdgeSendEvent({
          eventType: "interactions", //views
          cta: item?.name + ":Calculate Premium",
          type: "other",
          currentPage:
            "fill coverage details:" + item?.name + "/premium calc/np one",
          formName: item?.name + " Premium Calculator Form",
          errorMessage: error.toString(),
          previousPage: "select a plan/premium calc/np one",
          profile: profile,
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
        });
        setShowErrorModal(true);
      }
    } else {
      return;
    }
  };

  useEffect(() => {
    if (gender === ENUMS.GENDER.MALE && isBeautifulSelected) {
      setBottomErrorMessage("This benefit is only for Female");
    } else {
      setBottomErrorMessage(null);
    }
  }, [gender, isBeautifulSelected, errors]);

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
                  value={value}
                  ref={ref}
                  style={{ marginBottom: 20 }}
                  label="Date of Birth"
                  isError={errors?.dob ? true : false}
                  errorMessage={errors?.dob?.message}
                  onChange={(selectedDate) => {
                    setIsDobSelected(true);
                    onChange(selectedDate);
                    const age = getAge(selectedDate, "years");
                    setTerm(
                      theTerm.filter(
                        (t) => typeof t.value == "string" || t.value + age <= 80
                      )
                    );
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
                  errorMessage={errors?.gender?.message}
                  value={value}
                  onValueChange={(val) => {
                    onChange(val);
                    setGender(val);
                  }}
                >
                  <Radio label="Male" value={ENUMS.GENDER.MALE} />
                  <Radio label="Female" value={ENUMS.GENDER.FEMALE} />
                </RadioGroup>
              )}
            />
          </View>

          {/* Input Section */}
          <View style={{ marginTop: 20 }}>
            <Controller
              name="policyCoverageAmount"
              control={control}
              render={({ field: { ref, value, onChange } }) => (
                <InputCurrency
                  ref={ref}
                  keyboardType="numeric"
                  label="Coverage Amount"
                  description="A minimum of Rs.50,000 to a maximum of Rs.50,000,000"
                  value={value}
                  onChangeText={(val) => {
                    onChange(val);
                    setAmount(val);
                  }}
                  isError={errors?.policyCoverageAmount ? true : false}
                  errorMessage={errors?.policyCoverageAmount?.message}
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
                    {
                      label: "Annually",
                      value: ENUMS.MODE_OF_PREMIUM_PAYMENT.ANNUALLY,
                    },
                    {
                      label: "Semi-Annually",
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
                      ? term.map(({ label: d, value }) => ({
                          label: `${d}`,
                          value: value,
                        }))
                      : null
                  }
                  value={value}
                  onChangeOption={(option) => onChange(option)}
                  isError={errors?.policyTerm ? true : false}
                  errorMessage={errors?.policyTerm?.message}
                  customContent={
                    !isDobSelected && (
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
            Choose one or multiple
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
                  value={value ? RiderLimitCheck(amount, "10000000") : null}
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

          {bottomErrorMessage && (
            <Text style={styles.bottomErrorMessage}>{bottomErrorMessage}</Text>
          )}
        </View>

        {/* Calculate Premium Button */}
        <View style={styles.buttonContainer}>
          <MetLifeButton
            isFullWidth
            text="Calculate Premium"
            onPress={handleSubmit(onSubmit, (error, ess) => {
              console.log(error);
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
        onPressBackdrop={() => setShowErrorModal(false)}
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
