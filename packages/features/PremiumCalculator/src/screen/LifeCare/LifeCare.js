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
import { lifecareSchema } from "./lifecare-schema";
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
import { CardWithCheckboxInput } from "../../component/CardWithCheckboxInput/CardWithCheckboxInput";
import { MetLifeButton } from "@metlife-one/button";
import { postPremiumCalculator, getFormattedDate } from "../../util";
import { ENUMS } from "../../data/enums";
import { styles } from "./LifeCare.styles";
import { useAuth } from "@metlife-apac/react-hooks";
import moment from "moment";
import { getAge, KeyboardAwareScroll } from "../../util";
import { leadGenAnalytics } from "@metlife-one/adobeanalytics";
import { xdmEdgeSendEvent } from "../../../../../commons/helper";

export const LifeCare = ({ navigation, route }) => {
  const { item } = route.params;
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

  const onSubmit = async (data) => {
    setShowErrorModal(false);
    setShowNoNetwork(false);
    const isConnected = (await NetInfo.fetch()).isConnected;
    const {
      dob,
      gender,
      policyCoverageAmount,
      modeOfPremiumPayment,
      policyTerm,
      riderBrave,
      riderBeautiful,
    } = data;
    const formattedData = {
      planName: ENUMS.PLAN_NAME.LIFECARE.NAME,
      dob: getFormattedDate(dob),
      gender,
      policyCoverageAmount,
      modeOfPremiumPayment: modeOfPremiumPayment?.value,
      policyTerm: policyTerm?.value,
      coverage: [
        {
          coverageAmount: policyCoverageAmount,
          typeCode: ENUMS.TYPE_CODE.LIFECARE.LIFECARE,
        },
        riderBrave.typeCode && riderBrave,
        riderBeautiful.typeCode && riderBeautiful,
      ].filter((cov) => cov !== null),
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
            formName: item?.name + " Premium Calculator Form",
            profile: profile,
          });
          setIsLoading(false);
          navigation.navigate("LifeCareSummary", {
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
                  description="A minimum of Rs.200,000 to a maximum of Rs.15,000,000"
                  value={value}
                  onChangeText={(val) => onChange(val)}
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
                      ? new Array(1, 5, 10, 15, 20).map((d) => ({
                          label: `${d} ${d === 1 ? "Year" : "Years"}`,
                          value: d,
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
            name="riderBrave"
            control={control}
            render={({ field: { ref, onChange } }) => (
              <CardWithCheckboxInput
                ref={ref}
                style={{ marginTop: 15 }}
                title="LifeCare Brave"
                buttonText={null}
                value={ENUMS.TYPE_CODE.LIFECARE.BRAVE}
                description="LifeCare Brave provides coverage against 14 dreaded diseases."
                inputLabel="Coverage Amount"
                //inputDescription="A minimum of Rs.200,000 to maximum of Rs.5,000,000"  //Removed in MVP1
                isError={
                  errors?.riderBrave || bottomErrorMessage ? true : false
                }
                isInputError={errors.riderBrave ? true : false}
                inputErrorMessage={errors.riderBrave?.coverageAmount?.message}
                isInputFieldDisabled={!isBraveSelected}
                onChange={(cardValue, inputValue) => {
                  onChange({
                    typeCode: cardValue,
                    coverageAmount: Number(inputValue),
                  });
                  cardValue
                    ? setIsBraveSelected(true)
                    : setIsBraveSelected(false);
                }}
              />
            )}
          />

          {/* Rider 02 */}
          <Controller
            name="riderBeautiful"
            control={control}
            render={({ field: { ref, onChange } }) => (
              <CardWithCheckboxInput
                ref={ref}
                style={{ marginTop: 15 }}
                title="LifeCare Beautiful"
                buttonText={null}
                value={ENUMS.TYPE_CODE.LIFECARE.BEAUTIFUL}
                description="Provides coverage against 9 listed female-specific dreaded diseases."
                inputLabel="Coverage Amount"
                //  inputDescription="A minimum of Rs.200,000 to maximum of Rs.5,000,000" //Removed in MVP1
                isError={
                  errors?.riderBeautiful || bottomErrorMessage ? true : false
                }
                isInputError={errors.riderBeautiful ? true : false}
                inputErrorMessage={
                  errors.riderBeautiful?.coverageAmount?.message
                }
                isInputFieldDisabled={!isBeautifulSelected}
                onChange={(cardValue, inputValue) => {
                  onChange({
                    typeCode: cardValue,
                    coverageAmount: Number(inputValue),
                  });
                  if (cardValue) {
                    setIsBeautifulSelected(true);
                  } else {
                    setIsBeautifulSelected(false);
                  }
                }}
              />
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
