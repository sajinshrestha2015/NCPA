import React, { useState, useContext, useEffect } from "react";
import { View, Text } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { Controller, useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CustomHeader } from "@metlife-one/customheader";
import { InfoCard } from "@metlife-one/infocard";
import { Button } from "@metlife-one/button";
import { ValidationModal } from "@metlife-one/validationmodal";
import { DateSelector } from "@metlife-one/dateselector";
import { TimeSelector } from "@metlife-one/timeselector";

import { Context } from "../../options/context";
import { styles } from "./SelectDateTime.styles";
import { useAuth } from "@metlife-apac/react-hooks";
import moment from "moment";

const SelectDateTime = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    mode: "onSubmit",
    defaultValues: {
      preferredDate: "",
      preferredTime: "",
    },
  });

  const [showValidationModal, setShowValidationModal] = useState(false);

  const store = useSelector((state) => {
    return {
      internationalDoctor: state.internationalDoctor,
      dashboard: state.dashboard,
    };
  });

  const isDateInfoCardShown = store?.internationalDoctor?.isDateInfoCardShown;
  const formData = store?.internationalDoctor?.formData || {};
  const selectedDoctor = formData?.doctor || {};
  const doctorListResponse =
    store?.internationalDoctor?.doctorListResponse?.metadata || {};

  const { setInternationalDoctorFormData, setDateInfoCard } =
    useContext(Context);

  useEffect(() => {
    setValue("preferredDate", formData?.preferredDate || "");
  }, [formData]);

  const handleExitPress = () => {
    navigation.navigate("BottomNavigator", {
      screen: "360Health",
    });
  };

  const handleNextButtonPress = () => {
    setShowValidationModal(true);
  };

  const handleAcknowledgedPress = (data) => {
    setInternationalDoctorFormData({
      ...formData,
      preferredDate: data?.preferredDate || "",
      consultationTime: data?.preferredTime || "",
    });

    setShowValidationModal(false);

    navigation.navigate("InternationalDoctorConfirmation");
  };

  const { profile } = useAuth();

  //const MVP1ONLY = store.dashboard.MVP1ONLY;
  const MV2USERS = store?.dashboard?.MV2USERS;

  useEffect(() => {
    setValue("preferredDate", formData?.preferredDate || "");
  }, [formData]);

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
        subTitle="Select preferred date for the consulation"
        isProgressBar={true}
        initial={5}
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
        <View style={styles.padding}>
          {isDateInfoCardShown && (
            <View style={styles.infoView}>
              <InfoCard close onClosePress={() => setDateInfoCard()}>
                <Text style={styles.noteTxt}>
                  Consultations are subject to the doctor’s availability and
                  pending confirmation.
                </Text>
              </InfoCard>
            </View>
          )}

          <View style={styles.top}>
            <Controller
              control={control}
              render={({ field: { onChange, value } }, ...props) => {
                return (
                  <DateSelector
                    value={value}
                    placeHolder={"Preferred Consultation Date"}
                    errMsg={errors?.preferredDate?.message}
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
        </View>

        <View style={styles.bottom}>
          <Button
            testID="subumitBtn"
            accessibilityLabel="subumitBtn"
            onPress={handleSubmit(handleNextButtonPress)}
            text="Next"
          />
        </View>
      </View>

      <ValidationModal
        showModal={showValidationModal}
        clickHandler={() => {
          setShowValidationModal(false);
        }}
        title="You will receive an email to make payment."
        description="We will secure your appointment with the doctor and provide confirmation after the payment is made."
        primaryButtonText="Acknowledge"
        onPrimaryButtonPress={handleSubmit(handleAcknowledgedPress)}
      />
    </View>
  );
};

export default SelectDateTime;
