import React, { useState, useEffect, useRef, useContext } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  FlatList,
  Dimensions,
} from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { HeaderWithSteps } from "@metlife-one/header";
import { MetLifeButton } from "@metlife-one/button";
import {
  Input,
  InputDropdownModal,
  InputDatePicker,
  InputCurrency,
} from "@metlife-one/input";
import { RadioGroup, Radio, RadioCard } from "@metlife-one/customradiobutton";
import { useForm, Controller } from "react-hook-form";
import {
  OccupationData,
  LifeShieldPlans,
} from "../../data/premium-calculator-variables";
import { styles } from "./LifeShield.styles";
import { calculateAge, KeyboardAwareScroll } from "../../util";
import { CardWithCheckbox } from "../../component/CardWithCheckbox";
import { UnorderedList } from "../../component/UnorderedList";
import { yupResolver } from "@hookform/resolvers/yup";
import { lifeshieldSchema } from "./lifeshield-schema";
import { Loader } from "@metlife-one/loader";
import { ExitModal } from "@metlife-one/exitmodal";
import { NoNetworkModal } from "@metlife-one/nonetworkmodal";
import { ENUMS } from "../../data/enums";
import { postPremiumCalculator, getFormattedDate } from "../../util";
import Toast from "react-native-toast-message";
import { useAuth } from "@metlife-apac/react-hooks";
import moment from "moment";
import { leadGenAnalytics } from "@metlife-one/adobeanalytics";
import { xdmEdgeSendEvent } from "../../../../../commons/helper";

const ModeData = [
  { label: "Annual", value: "annually" },
  { label: "Semi-Annual", value: "semi-annually" },
  { label: "Single Premium", value: "single-premium" },
];

const LifeShield = ({ navigation, route }) => {
  const { item } = route.params;
  const [dob, setDob] = useState("");
  const [plan, setPlan] = useState(null);
  const [pkg, setPkg] = useState(null);
  const [radio, setRadio] = useState(null);
  const [occupation, setOccupation] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [showNoNetwork, setShowNoNetwork] = useState(false);

  const { profile } = useAuth();
  const calculatedAge = calculateAge(dob, Date.now());
  const clickHandler = async (data) => {
    setShowNoNetwork(false);
    const isConnected = (await NetInfo.fetch()).isConnected;
    const formData = data;
    const { age, gender, ...rest } = data;
    const selected =
      plan?.package.filter((item) => item.value === pkg)[0] || null;

    const replaceCommaInString = (input) => {
      if (typeof input === "string") {
        return input.split(",").join("");
      }

      return "Input not a string";
    };

    const coverageArray = () => {
      let arr = [];

      if ("ND" in selected.benefits === true) {
        arr.push({
          coverageAmount: replaceCommaInString(selected.benefits.ND),
          modeOfPayment: formData.modeOfPremiumPayment.value,
          policyTerm: "5",
          typeCode: ENUMS.TYPE_CODE.LIFESHIELD.LIFESHIELD,
        });
      }
      if ("AD" in selected.benefits === true) {
        arr.push({
          coverageAmount: replaceCommaInString(selected.benefits.AD),
          modeOfPayment: formData.modeOfPremiumPayment.value,
          policyTerm: "5",
          typeCode: ENUMS.TYPE_CODE.LIFESHIELD.AD_LUMPSUM,
        });
      }
      if ("ADLT" in selected.benefits === true) {
        arr.push({
          coverageAmount: replaceCommaInString(selected.benefits.ADLT),
          modeOfPayment: formData.modeOfPremiumPayment.value,
          policyTerm: "5",
          typeCode: ENUMS.TYPE_CODE.LIFESHIELD.AD_LIFETIME,
        });
      }
      if ("AMR" in selected.benefits === true) {
        arr.push({
          coverageAmount: replaceCommaInString(selected.benefits.AMR),
          modeOfPayment: formData.modeOfPremiumPayment.value,
          policyTerm: "5",
          typeCode: ENUMS.TYPE_CODE.LIFESHIELD.AMR,
        });
      }
      if ("IH" in selected.benefits === true) {
        arr.push({
          coverageAmount: replaceCommaInString(selected.benefits.IH),
          modeOfPayment: formData.modeOfPremiumPayment.value,
          policyTerm: "5",
          typeCode: ENUMS.TYPE_CODE.LIFESHIELD.IH_A,
        });
      }

      if ("IHS" in selected.benefits === true) {
        arr.push({
          coverageAmount: replaceCommaInString(selected.benefits.IHS),
          modeOfPayment: formData.modeOfPremiumPayment.value,
          policyTerm: "5",
          typeCode: ENUMS.TYPE_CODE.LIFESHIELD.IH_S,
        });
      }

      if (formData.riderAWI === true) {
        arr.push({
          coverageAmount: replaceCommaInString(selected.riderVal),
          modeOfPayment: formData.modeOfPremiumPayment.value,
          policyTerm: "5",
          typeCode: ENUMS.TYPE_CODE.LIFESHIELD.AWI,
        });
      }
      if (formData.riderASIH === true) {
        arr.push({
          coverageAmount: replaceCommaInString(selected.riderVal),
          modeOfPayment: formData.modeOfPremiumPayment.value,
          policyTerm: "5",
          typeCode: ENUMS.TYPE_CODE.LIFESHIELD.IH_SURGICAL,
        });
      }
      return arr;
    };

    const formattedData = {
      planName: ENUMS.PLAN_NAME.LIFESHIELD.NAME,
      dob: getFormattedDate(dob),
      gender,
      modeOfPremiumPayment: formData.modeOfPremiumPayment.value,
      policyTerm: "5",
      occupationCategoryCode: formData.occupation.class,
      coverage: coverageArray(),
    };

    if (!isConnected) {
      setShowNoNetwork(true);
    } else {
      try {
        setIsLoading(true);
        // leadGenAnalytics("calculatePremium", profile, null, "Life Shield");
        const response = await postPremiumCalculator(formattedData);
        if (response.status !== 200) {
          // xdmEdgeSendEvent({
          //   eventType: "interactions", //views
          //   cta: item?.name + ":Calculate Premium",
          //   type: "other",
          //   currentPage:
          //     "fill coverage details:" + item?.name + "/premium calc/np one",
          //   errorMessage: response?.status.toString(),
          //   previousPage: "select a plan/premium calc/np one",
          //   profile: profile,
          // });
          setIsLoading(false);
        }

        setIsLoading(false);
        navigation.navigate("LifeShieldSummary", {
          planName: formData.plan.label,
          icon: item.icon,
          age: calculatedAge,
          mode: formData.modeOfPremiumPayment,
          policyTerm: "5",
          job: formData.occupation,
          selectedPackage: selected,
          gender: formData.gender,
          data: rest,
          response: response,
        });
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
      } catch (error) {
        if (error) {
          setIsLoading(false);
          Toast.show({
            type: "error",
            visibilityTime: 8000,
            text1: "Error contacting server. Please try again later",
          });
          xdmEdgeSendEvent({
            eventType: "interactions", //views
            cta: item?.name + ":Calculate Premium",
            type: "other",
            currentPage:
              "fill coverage details:" + item?.name + "/premium calc/np one",
            errorMessage: error.toString(),
            previousPage: "select a plan/premium calc/np one",
            profile: profile,
            formName: item?.name + " Premium Calculator Form",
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
        }
        // __DEV__ && console.log(error);
      }
    }
  };

  //Package Carousel Snapping
  const windowWidth = Dimensions.get("window").width;
  const flatlistRef = useRef();
  const previewCount = 1;
  const itemWidth = windowWidth / (previewCount + 0.1);
  const startScroll = (itemWidth * 1.95) / 2;

  useEffect(() => {
    if (flatlistRef.current)
      flatlistRef.current.scrollToOffset({
        offset: startScroll,
        animated: false,
      });
  }, [flatlistRef]);

  const {
    handleSubmit,
    formState: { errors, isDirty, isSubmitSuccessful },
    control,
    reset,
    formState,
    getValues,
  } = useForm({
    resolver: yupResolver(lifeshieldSchema, { abortEarly: false }),
    criteriaMode: "all",
    mode: "onChange",
  });

  useEffect(() => {
    setPkg(null);
    reset({
      ...getValues(),
      riderAWI: false,
      riderASIH: false,
    });
  }, [plan, occupation]);

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset({
        ...getValues(),
        riderAWI: false,
        riderASIH: false,
      });
    }
  }, [formState, reset]);

  const RenderRider = () => {
    if (plan.value === "LSP01") {
      if (occupation.class === "C" || occupation.class === "D") {
        return null;
      }
      return (
        <Controller
          name="riderAWI"
          control={control}
          render={({ field: { ref, value, onChange } }) => (
            <CardWithCheckbox
              buttonText={null}
              ref={ref}
              style={{ marginTop: 15 }}
              title="Accidental Weekly Income (AWI)"
              description="Other injuries may prevent you from going to work. We recognize this and will replace part of this loss income with a cash compensation for your temporary disability."
              onCheck={(checked) => {
                onChange(checked);
              }}
              isChecked={value}
              isDisabled={pkg ? false : true}
            >
              <InputCurrency
                label="Coverage Amount"
                value={
                  value
                    ? plan?.package.filter((item) => item.value === pkg)[0]
                        .riderVal
                    : null
                }
                isTextFieldDisabled
              />
            </CardWithCheckbox>
          )}
        />
      );
    }
    if (plan.value === "CP001") {
      if (occupation.class === "C" || occupation.class === "D") {
        return null;
      }
      return (
        <Controller
          defaultValue={false}
          name="riderAWI"
          control={control}
          render={({ field: { ref, value, onChange } }) => (
            <CardWithCheckbox
              buttonText={null}
              ref={ref}
              style={{ marginTop: 15 }}
              title="Accidental Weekly Income (AWI)"
              description="Other injuries may prevent you from going to work. We recognize this and will replace part of this loss income with a cash compensation for your temporary disability."
              onCheck={(checked) => {
                onChange(checked);
              }}
              isChecked={value}
              isDisabled={pkg ? false : true}
            >
              <InputCurrency
                label="Coverage Amount"
                value={
                  value
                    ? plan?.package.filter((item) => item.value === pkg)[0]
                        .riderVal
                    : null
                }
                isTextFieldDisabled
              />
            </CardWithCheckbox>
          )}
        />
      );
    }
    if (plan.value === "ASP01") {
      return (
        <Controller
          defaultValue={false}
          name="riderASIH"
          control={control}
          render={({ field: { ref, value, onChange } }) => (
            <CardWithCheckbox
              buttonText={null}
              ref={ref}
              style={{ marginTop: 15 }}
              title="Accident & Sickness In-Hospital Surgical Expenses (A & S In-Hospital Surgical Expenses)"
              description="Some Injuries & Sickness at Hospital requires surgical procedure. This benefit provides cash compensation for surgical expenses as per surgical schedule."
              onCheck={(checked) => {
                onChange(checked);
              }}
              isChecked={value}
              isDisabled={pkg ? false : true}
            >
              <InputCurrency
                label="Coverage Amount"
                value={
                  value
                    ? plan?.package.filter((item) => item.value === pkg)[0]
                        .riderVal
                    : null
                }
                isTextFieldDisabled
              />
            </CardWithCheckbox>
          )}
        />
      );
    }

    return <Text>No Rider Available Riders</Text>;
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
      profile: profile,
      formName: item?.name + " Premium Calculator Form",
    });
    if (typeof profile?.dateOfBirth === "string") {
      setDob(moment(profile?.dateOfBirth, "YYYY-DD-MM"));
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
      <KeyboardAwareScroll>
        <View style={styles.container}>
          <View style={{ flexDirection: "column", marginTop: 30 }}>
            <Text style={styles.selectPlanWrapper}>Selected Plan</Text>
            <View style={styles.titleWrapper}>
              <Text style={styles.title}>Life Shield (5 years Term)</Text>
              <Image source={item.icon} style={styles.icon}></Image>
            </View>
          </View>
          <View style={{ paddingVertical: 20 }}>
            <Text style={styles.coverageTitle}>Coverage Details</Text>
            <Controller
              name="age"
              defaultValue={userProfileDate}
              control={control}
              render={({
                field: { onChange, value },
                formState: { isDirty },
              }) => (
                <InputDatePicker
                  label="Date of Birth"
                  onChange={(val) => {
                    onChange(val);
                    setDob(val);
                  }}
                  value={value}
                  errorMessage={errors.age?.message}
                  isError={errors.age ? true : false}
                  calenderStartDate={
                    isDirty && value !== null
                      ? moment(value).format("MM/DD/YYYY")
                      : calenderEntryDate
                  }
                ></InputDatePicker>
              )}
            />
            <View style={{ paddingTop: 20 }}>
              <Text>Sex</Text>
            </View>
            <Controller
              name="gender"
              control={control}
              render={({ field: { onChange, value } }) => (
                <RadioGroup
                  onValueChange={(val) => {
                    setRadio(val);
                    onChange(val);
                  }}
                  value={value}
                  isError={errors.gender ? true : false}
                >
                  <Radio label="Male" value="1"></Radio>
                  <Radio label="Female" value="2"></Radio>
                </RadioGroup>
              )}
            />
            <Controller
              name="occupation"
              control={control}
              render={({ field: { onChange, value } }) => (
                <InputDropdownModal
                  style={{ marginBottom: 10 }}
                  label="Occupation"
                  value={value}
                  data={OccupationData}
                  errorMessage={errors.occupation?.message}
                  isError={errors.occupation ? true : false}
                  onChangeOption={(val) => {
                    onChange(val);
                    setOccupation(val);
                  }}
                ></InputDropdownModal>
              )}
            />
            {occupation && (
              <View style={styles.tag}>
                <Text style={styles.tagTitle}>Class {occupation.class}</Text>
              </View>
            )}

            <Controller
              name="plan"
              control={control}
              render={({ field: { onChange, value } }) => (
                <InputDropdownModal
                  style={{ marginVertical: 15 }}
                  label="Select a Plan Type"
                  data={occupation ? LifeShieldPlans : null}
                  value={value}
                  onChangeOption={(val) => {
                    onChange(val);
                    setPlan(val);
                  }}
                  errorMessage={errors?.plan?.message}
                  isError={errors.plan ? true : false}
                  customContent={
                    !occupation && (
                      <View style={{ marginTop: 10 }}>
                        <Text>
                          Please select an occupation before selecting a plan.
                        </Text>
                      </View>
                    )
                  }
                ></InputDropdownModal>
              )}
            />
            {plan && (
              <>
                <Controller
                  name="modeOfPremiumPayment"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <InputDropdownModal
                      style={{ marginBottom: 15 }}
                      data={ModeData}
                      value={value}
                      label={"Mode of Premium Payment"}
                      isError={errors.modeOfPremiumPayment ? true : false}
                      errorMessage={errors?.modeOfPremiumPayment?.message}
                      onChangeOption={(val) => {
                        onChange(val);
                      }}
                    />
                  )}
                />
                <Input
                  label="Policy Term"
                  value={"5 Years"}
                  isTextFieldDisabled
                  isDisabled
                ></Input>
              </>
            )}
          </View>
        </View>
        {plan && (
          // select a package section
          <View>
            <View style={{ paddingHorizontal: 16 }}>
              <Text style={styles.sectionTitle}>Select a Package</Text>
              <Text style={styles.sectionSubtitle}>Package Benefits</Text>
              <View style={{ paddingBottom: 25 }}>
                <UnorderedList texts={plan.benefitList}></UnorderedList>
              </View>
            </View>
            <View>
              {/* package list */}
              <Controller
                control={control}
                name="package"
                render={({ field: { onChange, value } }) => {
                  const snapToOffsets = plan.package.map((x, i) => {
                    return i * itemWidth * previewCount + startScroll;
                  });
                  return (
                    <RadioGroup
                      onValueChange={(val) => {
                        onChange(val);
                        setPkg(val);
                      }}
                      value={pkg}
                      isError={errors.package ? true : false}
                      errorMessage={errors?.package?.message}
                    >
                      <FlatList
                        ref={flatlistRef}
                        style={{}}
                        pagingEnabled={true}
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}
                        decelerationRate={0}
                        snapToOffsets={snapToOffsets}
                        snapToAlignment={"center"}
                        data={plan.package}
                        renderItem={({ item, index }) => {
                          return (
                            <View
                              style={{
                                width: itemWidth,
                                paddingLeft: 15,
                                paddingRight:
                                  index === plan.package.length - 1 ? 15 : 0,
                              }}
                            >
                              <RadioCard value={item.value}>
                                {/* package label */}
                                <Text style={styles.packageTitle}>
                                  {item.label}
                                </Text>
                                {/* benefit details */}
                                <View>
                                  <View style={styles.benefitBloc}>
                                    <Text style={styles.benefitTitle}>
                                      ND Coverage Amount:
                                    </Text>
                                    <View style={{ flexDirection: "row" }}>
                                      <Text style={styles.benefitSym}>Rs.</Text>
                                      <Text style={styles.benefitValue}>
                                        {item.benefits.ND}
                                      </Text>
                                    </View>
                                  </View>
                                  {item.benefits.AD && (
                                    <View style={styles.benefitBloc}>
                                      <Text style={styles.benefitTitle}>
                                        AD, D & PTD Coverage Amount:
                                      </Text>
                                      <View style={{ flexDirection: "row" }}>
                                        <Text style={styles.benefitSym}>
                                          Rs.
                                        </Text>
                                        <Text style={styles.benefitValue}>
                                          {item.benefits.AD}
                                        </Text>
                                      </View>
                                    </View>
                                  )}
                                  {item.benefits.ADLT && (
                                    <View style={styles.benefitBloc}>
                                      <Text style={styles.benefitTitle}>
                                        AD, D & PTD - LTI (per Month):
                                      </Text>
                                      <View style={{ flexDirection: "row" }}>
                                        <Text style={styles.benefitSym}>
                                          Rs.
                                        </Text>
                                        <Text style={styles.benefitValue}>
                                          {item.benefits.ADLT}
                                        </Text>
                                      </View>
                                    </View>
                                  )}
                                  {item.benefits.AMR && (
                                    <View style={styles.benefitBloc}>
                                      <Text style={styles.benefitTitle}>
                                        AMR Coverage Amount (Per Accident):
                                      </Text>
                                      <View style={{ flexDirection: "row" }}>
                                        <Text style={styles.benefitSym}>
                                          Rs.
                                        </Text>
                                        <Text style={styles.benefitValue}>
                                          {item.benefits.AMR}
                                        </Text>
                                      </View>
                                    </View>
                                  )}
                                  {item.benefits.IH && (
                                    <View style={styles.benefitBloc}>
                                      <Text style={styles.benefitTitle}>
                                        IH-A Coverage Amount (Per Week)
                                      </Text>
                                      <View style={{ flexDirection: "row" }}>
                                        <Text style={styles.benefitSym}>
                                          Rs.
                                        </Text>
                                        <Text style={styles.benefitValue}>
                                          {item.benefits.IH}
                                        </Text>
                                      </View>
                                    </View>
                                  )}
                                </View>
                              </RadioCard>
                            </View>
                          );
                        }}
                      />
                    </RadioGroup>
                  );
                }}
              />
            </View>
          </View>
        )}

        {plan?.riders && (
          <View style={styles.benefitWrapper}>
            <View
              style={{
                paddingHorizontal: 16,
                paddingTop: 20,
                paddingBottom: 15,
              }}
            >
              {occupation.class === "C" || occupation.class === "D" ? null : (
                <Text style={styles.benefitHeader}>
                  Choose Additional Benefit Rider(s):
                </Text>
              )}
            </View>
            <View style={styles.benefitCardWrapper}>
              <RenderRider />
            </View>
          </View>
        )}
        <View style={{ flex: 1, justifyContent: "flex-end" }}>
          <View style={styles.buttonWrapper}>
            <MetLifeButton
              isFullWidth
              text={"Calculate Premium"}
              onPress={handleSubmit(clickHandler, (error, ess) => {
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
          onPress={handleSubmit(clickHandler)}
        />
      </KeyboardAwareScroll>
    </>
  );
};

export { LifeShield };
