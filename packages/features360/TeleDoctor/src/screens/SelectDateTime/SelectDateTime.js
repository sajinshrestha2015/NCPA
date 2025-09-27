import React, { useState, useContext, useEffect } from "react";
import { View, Text, ScrollView } from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import { Controller, useForm } from "react-hook-form";
import { useSelector } from "react-redux";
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
import { TimeSelector } from "@metlife-one/timeselector";
import moment from "moment";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
const SelectDateTime = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    mode: "onSubmit",
    defaultValues: {
      preferredDate: "",
    },
  });

  const { profile } = useAuth();

  const [showValidationModal, setShowValidationModal] = useState(false);

  const store = useSelector((state) => {
    return {
      teleDoctor: state.teleDoctor,
      dashboard: state.dashboard,
    };
  });
  // const MVP1ONLY = store.dashboard.MVP1ONLY;
  const MV2USERS = store?.dashboard?.MV2USERS;

  const formData = store?.teleDoctor?.formData || {};
  const selectedDoctor = formData?.doctor || {};

  const doctorListResponse =
    store?.teleDoctor?.doctorListResponse?.metadata || {};

  const isDateInfoCardShown = store?.teleDoctor?.isDateInfoCardShown;

  const { setTeleDoctorFormData, setDateInfoCard } = useContext(Context);
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "consultation date & time/tele doc/np one",
      previousPage: "enter patient's information/tele doc/np one",
      profile: profile,
      formName: "Tele Doctor Form",
    };
    xdmEdgeSendEvent(data);
  }, []);
  useEffect(() => {
    setValue("preferredDate", formData?.preferredDate || "");
  }, [formData]);

  const handleExitPress = () => {
    navigation.navigate("BottomNavigator", {
      screen: "360Health",
    });
  };

  const handleNextButtonPress = () => {
    const data = {
      eventType: "interactions", //views
      currentPage: "consultation date & time/tele doc/np one",
      previousPage: "enter patient's information/tele doc/np one",
      profile: profile,
      formName: "Tele Doctor Form",
      cta: "Next",
      type: "other",
    };
    xdmEdgeSendEvent(data);
    setShowValidationModal(true);
    const data1 = {
      eventType: "views", //views
      currentPage:
        "appointment confirmation/consultation date time/tele doc/np one",
      previousPage: "consultation date time/tele doc/np one",
      profile: profile,
      formName: "Tele Doctor Form",
    };
    xdmEdgeSendEvent(data1);
  };

  const handleAcknowledgedPress = (data) => {
    setTeleDoctorFormData({
      ...formData,
      preferredDate: data?.preferredDate || "",
      consultationTime: data?.preferredTime || "",
    });
    setShowValidationModal(false);
    const data1 = {
      eventType: "interactions", //views
      currentPage:
        "appointment confirmation/consultation date time/tele doc/np one",
      previousPage: "consultation date time/tele doc/np one",
      profile: profile,
      formName: "Tele Doctor Form",
      cta: "Acknowledge",
      type: "other",
    };
    xdmEdgeSendEvent(data1);
    navigation.navigate("TeleDoctorConfirmation");
  };

  const [isSelectedDate, setIsSelectedDate] = useState(false);
  useEffect(() => {
    setIsSelectedDate(
      formData?.preferredDate ? formData?.preferredDate : false
    );
    setValue("consultationDate", formData?.preferredDate || "");
  }, [formData]);

  return (
    <View style={styles.container}>
      <CustomHeader
        showBackBtn={true}
        showCloseBtn={true}
        backHandler={() => navigation.goBack(null)}
        headerType="medium"
        subTitle="Select preferred date for consultation"
        isProgressBar={true}
        initial={5}
        final={7}
        exitHandler={handleExitPress}
      />

      <View
        style={[
          styles.contentContainer,
          { paddingBottom: insets?.bottom || wp(4) },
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
                Consultations are subject to the doctor’s availability and
                pending confirmation.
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
                    placeHolder={"Preferred Consultation Date"}
                    errMsg={errors?.preferredDate?.message || ""}
                    calendarTitle={"Consultation Date"}
                    onDayPress={(value) => {
                      onChange(value);
                      setIsSelectedDate(value);
                    }}
                    unavailability={selectedDoctor?.unavailabilities}
                    schedules={selectedDoctor?.schedules}
                    isWeekEndsDisabled={
                      !(
                        (Array.isArray(selectedDoctor?.unavailabilities) &&
                          selectedDoctor?.unavailabilities?.length) ||
                        (Array.isArray(selectedDoctor?.schedules) &&
                          selectedDoctor?.schedules?.length)
                      )
                    }
                    currentDate={doctorListResponse?.currentDate}
                    timeGap={doctorListResponse?.gap}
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

          {isSelectedDate && (
            <View style={styles.top}>
              <Controller
                control={control}
                render={({ field: { onChange, value } }, ...props) => {
                  return (
                    <TimeSelector
                      value={value}
                      placeHolder={"Preferred Consultation Time"}
                      errMsg={errors?.preferredTime?.message}
                      title={"Consultation Time"}
                      onTimePressed={(value) => {
                        onChange(value);
                      }}
                      gap={doctorListResponse?.gap}
                      selectedDate={isSelectedDate}
                      serverTime={moment(
                        doctorListResponse?.currentDate,
                        "YYYY-MM-DD HH:mm:ss"
                      )}
                      {...props}
                    />
                  );
                }}
                name="preferredTime"
                rules={{
                  required: {
                    value: true,
                    message: "This field is required.",
                  },
                }}
              />
            </View>
          )}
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
        clickHandler={() => {
          setShowValidationModal(false);
        }}
        title="You will receive an appointment confirmation within 2 business days."
        description="The doctor’s office will call to confirm your appointment."
        primaryButtonText="Acknowledge"
        onPrimaryButtonPress={handleSubmit(handleAcknowledgedPress)}
      />
    </View>
  );
};

export default SelectDateTime;
