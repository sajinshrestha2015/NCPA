import React, { useState, useContext, useEffect } from "react";
import { ScrollView, View, Text } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios";
import { useAuth } from "@metlife-apac/react-hooks";
import { noviceSchema } from "./novice-schema";
import { HeaderWithSteps } from "@metlife-one/header";
import { Input, InputDropdownModal } from "@metlife-one/input";
import { ServerErrorModal } from "@metlife-one/servererrormodal";
import { DialogBox } from "@metlife-one/dialogbox";
import { MetLifeButton } from "@metlife-one/button";
import { TermsAndCondition } from "@metlife-one/termsandcondition";
import { ExitModal } from "@metlife-one/exitmodal";
import { Loader } from "@metlife-one/loader";
import { provinces, education, API_ENDPOINT } from "./data";
import { styles } from "./FillDetailsAgent.style";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export const FillDetailsAgent = ({ navigation, route }) => {
  const [province, setProvince] = useState();
  const [district, setDistrict] = useState();
  const [agencies, setAgencies] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const { profile } = useAuth();
  const { from } = route.params;

  useEffect(() => {
    resetField("district");
    resetField("preferredAgency");
    resetField("educationLevel");
  }, [province]);

  const {
    control,
    formState: { errors },
    handleSubmit,
    resetField,
  } = useForm({ mode: "onChange", resolver: yupResolver(noviceSchema) });

  const onSubmit = async (data) => {
    const {
      fullName,
      contactNumber,
      contactEmail,
      province,
      district,
      preferredAgency,
      educationLevel,
      comments,
    } = data;

    const formattedData = {
      fullName,
      contactNumber,
      contactEmail,
      region: province.value,
      district: district !== undefined ? district.value : null,
      agency: preferredAgency !== undefined ? preferredAgency.value : null,
      educationLevel:
        educationLevel !== undefined ? educationLevel.value : null,
      comments: comments !== undefined ? comments : null,
      isBinah: from === "Binah" ? true : false,
    };

    try {
      setShowErrorModal(false);
      setIsLoading(true);
      const res = await axios.post(API_ENDPOINT, formattedData);
      if (res.status !== 200) {
        setIsLoading(false);
        throw new Error();
      }
      setIsLoading(false);
      navigation.navigate("BecomeAgentSuccess", { from: route?.params?.from });
    } catch (error) {
      setIsLoading(false);
      setShowErrorModal(true);
    }
  };

  //email default checks, might want to get backend to not return - for empty fields, but return null
  const emailDefaultCheck =
    profile?.email === " - " || profile?.email === undefined
      ? ''
      : profile?.email;

  return (
    <>
      {isLoading && <Loader />}
      <HeaderWithSteps
        title="Fill in personal details"
        currentStep={2}
        finalStep={2}
        showProgressBar
        showBackButton
        showCloseButton
        onPressClose={() => setIsOpen(true)}
        onPressBack={() => navigation.goBack()}
      />
      <KeyboardAwareScrollView extraScrollHeight={50}>
        <View style={styles.container}>
          {/* Full Name */}
          <Controller
            name="fullName"
            defaultValue={profile?.name}
            control={control}
            render={({ field: { ref, value, onChange } }) => (
              <Input
                ref={ref}
                label="Full Name"
                autoCapitalize="words"
                value={value}
                onChangeText={onChange}
                isError={errors.fullName ? true : false}
                errorMessage={errors.fullName?.message}
                testID="fullNameInput"
              />
            )}
          />

          {/* Contact Number */}
          <Controller
            name="contactNumber"
            defaultValue={profile?.userName}
            control={control}
            render={({ field: { ref, value, onChange } }) => (
              <Input
                ref={ref}
                style={{ marginTop: 15 }}
                label="Contact Number"
                keyboardType="number-pad"
                maxLength={10}
                value={value}
                onChangeText={onChange}
                isError={errors.contactNumber ? true : false}
                errorMessage={errors.contactNumber?.message}
                testID="contactNumberInput"
              />
            )}
          />

          {/* Contact Email */}
          <Controller
            name="contactEmail"
            defaultValue={emailDefaultCheck}
            control={control}
            render={({ field: { ref, value, onChange } }) => (
              <Input
                ref={ref}
                style={{ marginTop: 15 }}
                label="Contact Email"
                keyboardType="email-address"
                value={value}
                onChangeText={onChange}
                isError={errors.contactEmail ? true : false}
                errorMessage={errors.contactEmail?.message}
                testID="contactEmailInput"
              />
            )}
          />

          {/* Province */}
          <Controller
            name="province"
            control={control}
            render={({ field: { ref, value, onChange } }) => (
              <InputDropdownModal
                ref={ref}
                style={{ marginTop: 15 }}
                label="Province"
                value={value}
                data={provinces.map((province) => {
                  return {
                    label: province.name,
                    value: province.name,
                  };
                })}
                onChangeOption={(option) => {
                  onChange(option);
                  setProvince(option);
                }}
                isError={errors.province ? true : false}
                errorMessage={errors.province?.message}
              />
            )}
          />

          {/* District */}
          <Controller
            name="district"
            control={control}
            render={({ field: { ref, value, onChange } }) => (
              <InputDropdownModal
                ref={ref}
                style={{ marginTop: 15 }}
                label="District (Optional)"
                value={value}
                data={
                  province
                    ? provinces
                        .find((p) => p.name === province.value)
                        .districts.map((d) => {
                          return {
                            label: d.name,
                            value: d.name,
                          };
                        })
                    : null
                }
                customContent={
                  !province && (
                    <View style={{ paddingHorizontal: 16, marginTop: 20 }}>
                      <Text style={styles.textContent}>
                        Please select Province before selecting District.
                      </Text>
                    </View>
                  )
                }
                onChangeOption={(option) => {
                  onChange(option);
                  setDistrict(option);
                  const content = provinces
                    .find((p) => p.name === province.value)
                    .districts.find((d) => d.name === option.value);
                  setAgencies(content.agencies);
                }}
              />
            )}
          />

          {/* Preferred Agency */}
          <Controller
            name="preferredAgency"
            control={control}
            render={({ field: { ref, value, onChange } }) => (
              <InputDropdownModal
                ref={ref}
                style={{ marginTop: 15 }}
                label="Preferred Agency (Optional)"
                value={value}
                type="HalfScreen"
                data={
                  district
                    ? agencies.map((a) => {
                        return {
                          label: a,
                          value: a,
                        };
                      })
                    : null
                }
                customContent={
                  !agencies.length > 0 && (
                    <View style={{ marginTop: 10 }}>
                      <Text style={styles.textContent}>
                        Sorry, currently we do not have any office in the
                        selected district.
                      </Text>
                    </View>
                  )
                }
                onChangeOption={(option) => onChange(option)}
              />
            )}
          />

          {/* Education Level */}
          <Controller
            name="educationLevel"
            control={control}
            render={({ field: { ref, value, onChange } }) => (
              <InputDropdownModal
                ref={ref}
                style={{ marginTop: 15 }}
                label="Education Level (Optional)"
                value={value}
                type="DatePicker"
                data={education}
                onChangeOption={(option) => onChange(option)}
              />
            )}
          />

          {/* Comments */}
          <Controller
            name="comments"
            control={control}
            render={({ field: { ref, value, onChange } }) => (
              <DialogBox
                ref={ref}
                style={{ marginVertical: 30 }}
                value={value}
                onChangeText={onChange}
              />
            )}
          />

          {/* Agree Terms */}
          <Controller
            name="agreeTnc"
            control={control}
            render={({ field: { ref, value, onChange } }) => (
              <TermsAndCondition
                ref={ref}
                isChecked={value}
                isError={errors?.agreeTnc ? true : false}
                errorMessage={errors?.agreeTnc?.message}
                onCheck={onChange}
              />
            )}
          />
          <MetLifeButton
            style={{ marginTop: 30, marginBottom: 15 }}
            isFullWidth
            text="Submit"
            onPress={handleSubmit(onSubmit)}
          />
        </View>
      </KeyboardAwareScrollView>
      <ExitModal
        isVisible={isOpen}
        onPressClose={() => setIsOpen(false)}
        onPressBackdrop={() => setIsOpen(false)}
        onPressPrimaryButton={() => navigation.navigate("BecomeAgent")}
        onPressSecondaryButton={() => setIsOpen(false)}
      />
      <ServerErrorModal
        isVisible={showErrorModal}
        onPressClose={() => setShowErrorModal(false)}
        onPressBackdrop={() => showErrorModal(false)}
        onPressPrimaryButton={handleSubmit(onSubmit)}
      />
    </>
  );
};
