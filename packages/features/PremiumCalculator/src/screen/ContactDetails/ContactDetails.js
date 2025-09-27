import React, { useState, useEffect } from "react";
import { View, Text, Linking } from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";
import { MetLifeButton } from "@metlife-one/button";
import { Input, InputDropdownModal } from "@metlife-one/input";
import { citiesFormatted } from "../../data/city-data";
import { ServerErrorModal } from "@metlife-one/servererrormodal";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { ContactDetailsSchema } from "./validator-schema";
import { TermsAndCondition } from "@metlife-one/termsandcondition";
import { Loader } from "@metlife-one/loader";
import Config from "react-native-config";
import axios from "axios";
import styles from "./ContactDetails.style";
import Toast from "react-native-toast-message";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

//prepopulate form information if logged in
import { useAuth } from "@metlife-apac/react-hooks";

//adobe analytics
import { xdmEdgeSendEvent } from "../../../../../commons/helper";

const API_ENDPOINT =
  Config.API_URL + `/leads/v1/leads-information/email-notification`;

export const ContactDetails = ({ navigation, route }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isServerError, setIsServerError] = useState(false);
  const { from } = route.params;

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(ContactDetailsSchema),
    shouldFocusError: true,
    mode: "onChange",
  });

  const { profile } = useAuth();

  useEffect(() => {
    xdmEdgeSendEvent({
      eventType: "views", //views
      currentPage:
        from === "Binah"
          ? "contact form/health risk assessment/np one"
          : "contact form/premium calc/np one",
      previousPage:
        from === "Binah"
          ? "welcome/health risk assessment/np one"
          : "estimated annual premium/premium calc/np one",
      profile: profile,
      formName: from + " Premium Calculator Form",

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
    });
  }, []);

  useEffect(() => {
    if (errors?.termsandcondition) {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1:
          "You must agree to the Terms and Conditions and Privacy Statement of MetLife services to proceed.",
      });
    }
  }, [errors?.termsandcondition]);

  const onSubmit = async (data) => {
    const formattedData = {
      isCustomer: profile?.name ? true : false,
      name: data.customerName,
      district: data.district.label,
      contactNumber: data.mobileNumber,
      emailId: data.email,
      policyNumber: profile?.policyNumber ? profile.policyNumber : null,
      isBinah: from === "Binah" ? true : false,
    };

    try {
      setIsLoading(true);
      const response = await axios.post(API_ENDPOINT, formattedData);
      if (response.status === 200) {
        xdmEdgeSendEvent({
          eventType: "interactions", //views
          cta: "Submit",
          type: "other",
          currentPage:
            from === "Binah"
              ? "contact form/health risk assessment/np one"
              : "contact form/premium calc/np one",
          formName: from + " Premium Calculator Form",
          previousPage:
            from === "Binah"
              ? "welcome/health risk assessment/np one"
              : "estimated annual premium/premium calc/np one",
          profile: profile,
        });
        setIsLoading(false);
        navigation.navigate("Success", { from: from });
      }
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      setIsServerError(true);
    }
  };

  const districtValue =
    typeof profile?.name === "string"
      ? {
          label: profile?.userAddress?.district,
          value: profile?.userAddress?.district,
        }
      : undefined;

  //email default checks, might want to get backend to not return - for empty fields, but return null
  const emailDefaultCheck =
    profile?.email === " - " || profile?.email === undefined
      ? null
      : profile?.email;

  return (
    <>
      {isLoading && <Loader />}
      <HeaderInnerPage
        title={null}
        onPressBack={() => navigation.goBack()}
        onPressClose={() => navigation.goBack()}
        exitHandler={() => navigation.goBack()}
      />
      <KeyboardAwareScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "space-between",
          flexDirection: "column",
        }}
      >
        <View style={styles.container}>
          <Text style={[styles.titleText]}>
            We Will Contact You Via Your Number Shortly
          </Text>
          <Text style={[styles.descText]}>Provide us your details</Text>
          <Controller
            defaultValue={profile?.name}
            control={control}
            name="customerName"
            render={({ field: { value, onChange } }) => (
              <Input
                style={styles.inputPadding}
                label={"Full Name"}
                value={value}
                onChangeText={(value) => onChange(value)}
                isError={errors?.customerName ? true : false}
                errorMessage={errors?.customerName?.message}
              />
            )}
          />
          <Controller
            name="district"
            defaultValue={districtValue}
            control={control}
            render={({ field: { value, onChange } }) => (
              <InputDropdownModal
                style={styles.inputPadding}
                label="District"
                data={citiesFormatted()}
                value={value}
                onChangeOption={(option) => {
                  onChange(option);
                }}
                isError={errors?.district ? true : false}
                errorMessage={errors?.district?.message}
              />
            )}
          />

          <Controller
            name="mobileNumber"
            defaultValue={profile?.userName}
            control={control}
            render={({ field: { value, onChange } }) => (
              <Input
                style={styles.inputPadding}
                label="Mobile Number"
                value={value}
                onChangeText={(number) => onChange(number)}
                keyboardType={"number-pad"}
                isError={errors?.mobileNumber ? true : false}
                errorMessage={errors?.mobileNumber?.message}
              />
            )}
          />
          <Controller
            name="email"
            defaultValue={emailDefaultCheck}
            control={control}
            render={({ field: { value, onChange } }) => (
              <Input
                style={styles.inputPadding}
                data-testid="email"
                accessibilityLabel="email"
                label="Email (optional)"
                value={value}
                onChangeText={onChange}
                isError={errors?.email ? true : false}
                errorMessage={errors?.email?.message}
              />
            )}
          />
          <Controller
            name="termsandcondition"
            control={control}
            render={({ field: { value, onChange } }) => (
              <View
                style={{ justifyContent: "flex-end", flex: 1, paddingTop: 20 }}
              >
                <TermsAndCondition
                  isChecked={value}
                  onCheck={(check) => {
                    onChange(check);
                  }}
                  isError={errors?.termsandcondition ? true : false}
                />
              </View>
            )}
          />
          <View style={[styles.buttonContainer]}>
            <MetLifeButton
              isFullWidth
              testId="subumitBtn"
              accessibilityLabel="subumitBtn"
              text="Submit"
              onPress={handleSubmit(onSubmit, (error, ess) => {
                const data = {
                  eventType: "interactions", //views
                  profile: profile,
                  errorMessage: Object.entries(error)
                    .map((v) => v[0] + " - " + v[1]?.message)
                    .toString(),
                  cta: "Submit",
                  type: "other",
                  currentPage:
                    from === "Binah"
                      ? "contact form/health risk assessment/np one"
                      : "contact form/premium calc/np one",
                  formName: from + " Premium Calculator Form",
                  previousPage:
                    from === "Binah"
                      ? "welcome/health risk assessment/np one"
                      : "estimated annual premium/premium calc/np one",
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
            />
          </View>
        </View>
      </KeyboardAwareScrollView>
      {/* Server Error Modal */}
      <ServerErrorModal
        isVisible={isServerError}
        onPressClose={() => setIsServerError(false)}
        onPressBackdrop={() => setIsServerError(false)}
        onPressPrimaryButton={() => setIsServerError(false)}
        onPressSecondaryButton={() => {
          Linking.openURL("tel:${+977 1 5970166}");
        }}
      />
    </>
  );
};
