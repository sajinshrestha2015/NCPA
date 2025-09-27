import React, { useState, useEffect, useRef, useContext } from "react";
import { Image, ScrollView, Text, View, Linking } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { eppSchema } from "./epp-schema";
import {
  getAge,
  getFormattedDate,
  postPremiumCalculator,
  KeyboardAwareScroll,
} from "../../util";
import { useAuth } from "@metlife-apac/react-hooks";
import { HeaderWithSteps } from "@metlife-one/header";
import { RadioGroup, Radio } from "@metlife-one/customradiobutton";
import {
  InputCurrency,
  InputDropdownModal,
  InputDatePicker,
} from "@metlife-one/input";
import { Loader } from "@metlife-one/loader";
import { ExitModal } from "@metlife-one/exitmodal";
import { ServerErrorModal } from "@metlife-one/servererrormodal";
import { NoNetworkModal } from "@metlife-one/nonetworkmodal";
import { CardWithCheckbox } from "../../component/CardWithCheckbox";
import { MetLifeButton } from "@metlife-one/button";
import { ENUMS } from "../../data/enums";
import { styles } from "./EPP.styles";
import moment from "moment";
import { leadGenAnalytics } from "@metlife-one/adobeanalytics";
import { xdmEdgeSendEvent } from "../../../../../commons/helper";

export const EPP = ({ navigation, route }) => {
  const { profile } = useAuth();
  const { item } = route.params;
  const [showExitModal, setShowExitModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showNoNetwork, setShowNoNetwork] = useState(false);
  const [amount, setAmount] = useState("");
  const [isDependentAgeSelected, setIsDependentAgeSelected] = useState(false);
  const [term, setTerm] = useState(16);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);
  const [dependantdob, setDependantdob] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm({ resolver: yupResolver(eppSchema), mode: "onChange" });

  const onSubmit = async (data) => {
    setShowErrorModal(false);
    setShowNoNetwork(false);
    const isConnected = (await NetInfo.fetch()).isConnected;
    const {
      parentDob,
      parentGender,
      dependentDob,
      dependentGender,
      policyCoverageAmount,
      modeOfPremiumPayment,
      policyTerm,
      riderPersonalAccident,
      riderDisabilityProtection,
    } = data;

    const formattedData = {
      planName: ENUMS.PLAN_NAME.EPP.NAME,
      dob: getFormattedDate(parentDob),
      gender: parentGender,
      policyCoverageAmount,
      modeOfPremiumPayment: modeOfPremiumPayment?.value,
      policyTerm: policyTerm?.value,
      coverage: [
        {
          coverageAmount: policyCoverageAmount,
          typeCode: ENUMS.TYPE_CODE.EPP.EPP,
        },
        riderPersonalAccident && {
          typeCode: ENUMS.TYPE_CODE.EPP.PERSONAL_ACCIDENT,
          coverageAmmount: policyCoverageAmount,
        },
        riderDisabilityProtection && {
          typeCode: ENUMS.TYPE_CODE.EPP.DISABILITY_PROTECTION,
          coverageAmmount: policyCoverageAmount,
        },
      ].filter((cov) => cov),
      insuredDetails: [
        {
          dob: getFormattedDate(dependentDob),
          gender: dependentGender,
          typeCode: ENUMS.TYPE_CODE.EPP.INSURED,
        },
      ],
    };

    if (!isConnected) {
      setShowNoNetwork(true);
    } else {
      try {
        setShowErrorModal(false);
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
          navigation.navigate("EPPSummary", {
            planName: item.name,
            planIcon: item.icon,
            data: formattedData,
            dependentDob: getFormattedDate(dependentDob),
            dependentGender: dependentGender,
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
          errorMessage: error.toString(),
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
          formName: item?.name + " Premium Calculator Form",
          previousPage: "select a plan/premium calc/np one",
          profile: profile,
        });
      }
    }
  };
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

          {/* Parent Section */}
          <View style={{ marginTop: 20 }}>
            <Text style={styles.textL}>Parent</Text>
            <Controller
              name="parentDob"
              control={control}
              defaultValue={userProfileDate}
              render={({
                field: { onChange, value },
                formState: { isDirty },
              }) => (
                <InputDatePicker
                  value={value}
                  style={{ marginTop: 15, marginBottom: 20 }}
                  label="Date of Birth"
                  isError={errors?.parentDob ? true : false}
                  errorMessage={errors?.parentDob?.message}
                  onChange={(selectedDate) => onChange(selectedDate)}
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
              name="parentGender"
              control={control}
              render={({ field: { ref, value, onChange } }) => (
                <RadioGroup
                  style={{ marginTop: 5 }}
                  isError={errors?.parentGender ? true : false}
                  errorMessage={errors?.parentGender?.message}
                  value={value}
                  onValueChange={(val) => onChange(val)}
                >
                  <Radio label="Male" value={ENUMS.GENDER.MALE} />
                  <Radio label="Female" value={ENUMS.GENDER.FEMALE} />
                </RadioGroup>
              )}
            />
          </View>

          {/* Dependent Section */}
          <View style={{ marginTop: 30 }}>
            <Text style={styles.textL}>Dependent</Text>
            <Controller
              name="dependentDob"
              control={control}
              render={({
                field: { onChange, value },
                formState: { isDirty },
              }) => (
                <InputDatePicker
                  style={{ marginTop: 15, marginBottom: 20 }}
                  label="Dependent's Date of Birth"
                  isError={errors?.dependentDob ? true : false}
                  errorMessage={errors?.dependentDob?.message}
                  value={value}
                  calenderStartDate={
                    isDirty
                      ? moment(value).format("MM/DD/YYYY")
                      : moment().format("MM/DD/YYYY")
                  }
                  onChange={(selectedDate) => {
                    setIsDependentAgeSelected(true);
                    setDependantdob(selectedDate);
                    onChange(selectedDate);
                  }}
                />
              )}
            />
            <Text style={styles.textLabel}>Dependent's Sex</Text>
            <Controller
              name="dependentGender"
              control={control}
              render={({ field: { ref, value, onChange } }) => (
                <RadioGroup
                  style={{ marginTop: 5 }}
                  isError={errors?.dependentGender ? true : false}
                  errorMessage={errors?.dependentGender?.message}
                  value={value}
                  onValueChange={(val) => onChange(val)}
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
                  keyboardType="numeric"
                  label="Coverage Amount"
                  description="A minimum of Rs.50,000 to a maximum of Rs.5,000,000"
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
                      label: "Annual",
                      value: ENUMS.MODE_OF_PREMIUM_PAYMENT.ANNUALLY,
                    },
                    {
                      label: "Semi-Annual",
                      value: ENUMS.MODE_OF_PREMIUM_PAYMENT.SEMI_ANNUALLY,
                    },
                    {
                      label: "Quarterly",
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
              render={({ field: { value, onChange } }) => (
                <InputDropdownModal
                  style={{ marginTop: 15 }}
                  label="Policy Term"
                  data={
                    isDependentAgeSelected
                      ? new Array(term)
                          .fill()
                          .map((d, i) => ({
                            label: `${i + 10} Years`,
                            value: i + 10,
                          }))
                          .filter(
                            (item) =>
                              item.value + getAge(dependantdob, "years") <= 25
                          )
                      : null
                  }
                  value={value}
                  onChangeOption={(option) => onChange(option)}
                  isError={errors?.policyTerm ? true : false}
                  errorMessage={errors?.policyTerm?.message}
                  isDisabled={errors?.dependentDob ? true : false}
                  customContent={
                    !isDependentAgeSelected && (
                      <View style={{ paddingHorizontal: 16, marginTop: 20 }}>
                        <Text style={styles.textCustomContent}>
                          Please enter Dependent's Date of Birth before
                          selecting Policy Term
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
            name="riderPersonalAccident"
            control={control}
            render={({ field: { ref, value, onChange } }) => (
              <CardWithCheckbox
                ref={ref}
                style={{ marginTop: 15 }}
                title="Personal Accident"
                buttonText={null}
                description="Benefit that covers accidental death, dismemberment and Permanent total disability equivalent to Coverage"
                onCheck={(checked) => onChange(checked)}
                isChecked={value}
              >
                <InputCurrency
                  label="Coverage Amount"
                  //   description="A minimum of Rs.50,000 to a maximum of Rs.5,000,000" //Removed in MVP1
                  value={value ? amount : null}
                  isTextFieldDisabled
                />
              </CardWithCheckbox>
            )}
          />

          {/* Rider 02 */}
          <Controller
            name="riderDisabilityProtection"
            control={control}
            render={({ field: { ref, value, onChange } }) => (
              <CardWithCheckbox
                ref={ref}
                style={{ marginTop: 15 }}
                title="Disability Protection"
                buttonText={null}
                description="Benefit that covers Waiver of Premium in case of parent's permanent disability due to sickness or accident"
                onCheck={(checked) => onChange(checked)}
                isChecked={value}
              >
                <InputCurrency
                  label="Coverage Amount"
                  //  description="A minimum of Rs.50,000 to a maximum of Rs.5,000,000" //Removed in MVP1
                  value={value ? amount : null}
                  isTextFieldDisabled
                />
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
                formName: item?.name + " Premium Calculator Form",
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
