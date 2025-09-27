import React, { useState, useContext, useEffect } from "react";
import { View, Text, ScrollView } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CustomHeader } from "@metlife-one/customheader";
import { InfoCard } from "@metlife-one/infocard";
import { Button } from "@metlife-one/button";
import { ValidationModal } from "@metlife-one/validationmodal";
import * as assets from "@metlife-one/assets";

import { Context } from "../../options/context";
import { styles } from "./SelectDateTime.styles";
import { DateSelector } from "@metlife-one/dateselector";
import { useAuth } from "@metlife-apac/react-hooks";
import { xdmEdgeSendEvent } from "@metlife-one/helper";

const SelectDateTime = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onSubmit",
    defaultValues: {
      preferredDate: "",
    },
  });

  const [showValidationModal, setShowValidationModal] = useState(false);
  const actions = useDispatch();
  const store = useSelector((state) => {
    return {
      homeTesting: state.homeTesting,
    };
  });
  const isDateInfoCardShown = store?.homeTesting?.isDateInfoCardShown;
  const allMedicalInstitutionList =
    store?.homeTesting?.allMedicalInstitutionResponse?.metadata || {};
  const { profile, isLoggedIn } = useAuth();

  const { setHomeTestingFormData, setDateInfoCard } = useContext(Context);
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "select date and time/home medical test/np one",
      previousPage: "select medical institution/home medical test/np one",
      profile: profile,
      formName: "Home Testing Form",
    };
    xdmEdgeSendEvent(data);
  }, []);
  const handleExitPress = () => {
    if (!isLoggedIn) {
      actions({ type: "NUDGE_FLAG_ENABLED", payload: {} });
    }
    navigation.navigate("BottomNavigator", {
      screen: "360Health",
    });
  };

  const handleNextButtonPress = () => {
    const data = {
      eventType: "interactions", //views
      currentPage: "select date and time/home medical test/np one",
      previousPage: "select medical institution/home medical test/np one",
      profile: profile,
      formName: "Home Testing Form",
      cta: "Next",
      type: "other",
    };
    xdmEdgeSendEvent(data);
    setShowValidationModal(true);
    const data1 = {
      eventType: "views", //views
      currentPage:
        "appointment confirmation/select date and time/home medical test/np one",
      previousPage: "select date and time/home medical test/np one",
      profile: profile,
      formName: "Home Testing Form",
    };
    xdmEdgeSendEvent(data1);
  };

  const handleAcknowledgedPress = (data) => {
    const data1 = {
      eventType: "interactions", //views
      currentPage:
        "appointment confirmation/select date and time/home medical test/np one",
      previousPage: "select date and time/home medical test/np one",
      profile: profile,
      formName: "Home Testing Form",
      cta: "Acknowledge",
      type: "other",
    };
    xdmEdgeSendEvent(data1);
    const formData = store?.homeTesting?.formData || {};
    setHomeTestingFormData({
      ...formData,
      preferredDate: data?.preferredDate || "",
    });
    setShowValidationModal(false);
    navigation.navigate("HomeTestingConfirmation");
  };

  return (
    <View style={styles.container}>
      <CustomHeader
        showBackBtn={true}
        showCloseBtn={true}
        backHandler={() => navigation.goBack(null)}
        headerType="medium"
        subTitle="Select preferred date for the medical test(s)"
        isProgressBar={true}
        initial={4}
        final={6}
        exitHandler={handleExitPress}
      />

      <View
        style={[
          styles.contentContainer,
          {
            paddingBottom: insets?.bottom || wp(4),
          },
        ]}
      >
        {isDateInfoCardShown && (
          <View style={{ marginHorizontal: wp(4), marginBottom: wp(4) }}>
            <InfoCard close onClosePress={() => setDateInfoCard()}>
              <Text
                style={[
                  assets?.fontStyles?.secondary,
                  { color: assets?.darkestgray, lineHeight: 19 },
                ]}
              >
                We will call you within{" "}
                <Text style={{ fontFamily: assets.fontFamily.NotoSans.Bold }}>
                  2 business days
                </Text>{" "}
                to confirm the timing.
              </Text>
            </InfoCard>
          </View>
        )}

        <ScrollView
          contentContainerStyle={{
            marginHorizontal: wp(4),
          }}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.marginTop15}>
            <Controller
              control={control}
              render={({ field: { onChange, value } }, ...props) => {
                return (
                  <DateSelector
                    value={value}
                    placeHolder={"Preferred Testing Date"}
                    errMsg={errors?.preferredDate?.message}
                    calendarTitle={"Home Testing Date"}
                    onDayPress={onChange}
                    currentDate={allMedicalInstitutionList?.currentDate}
                    timeGap={allMedicalInstitutionList?.gap}
                    {...props}
                  />
                );
              }}
              name="preferredDate"
              rules={{
                required: {
                  value: true,
                  message: "This field is required.",
                },
              }}
            />
          </View>
        </ScrollView>

        <View style={{ paddingHorizontal: wp(4) }}>
          <Button
            testID="subumitBtn"
            accessibilityLabel="subumitBtn"
            text="Next"
            onPress={handleSubmit(handleNextButtonPress)}
            primary={true}
            whiteReversed={false}
          />
        </View>
      </View>

      <ValidationModal
        showModal={showValidationModal}
        height={hp(37)}
        clickHandler={() => {
          setShowValidationModal(false);
        }}
        title="Your timing is not confirmed yet!"
        primaryButtonText="Acknowledge"
        onPrimaryButtonPress={handleSubmit(handleAcknowledgedPress)}
      >
        <Text
          style={[
            assets.fontStyles.body,
            { color: assets.darkestgray, marginTop: 10 },
          ]}
        >
          Our representative will contact you to confirm the timing within{" "}
          <Text style={{ fontFamily: assets.fontFamily.NotoSans.Bold }}>
            2 business days
          </Text>
          .
        </Text>
      </ValidationModal>
    </View>
  );
};

export default SelectDateTime;
