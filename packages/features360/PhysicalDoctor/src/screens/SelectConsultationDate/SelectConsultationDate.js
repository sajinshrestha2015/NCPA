import React, { useState, useContext, useEffect } from "react";
import { Text, View } from "react-native";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import moment from "moment";

import { CustomHeader } from "@metlife-one/customheader";
import { Button } from "@metlife-one/button";
import { InfoCard } from "@metlife-one/infocard";
import { DateSelector } from "@metlife-one/dateselector";
import { ValidationModal } from "@metlife-one/validationmodal";

// import { alert, calendar, clock, close } from "./assets";
import styles from "./SelectConsultationDateStyle";
import { Context } from "../../options/context";
import { TimeSelector } from "@metlife-one/timeselector/src";
import { useAuth } from "@metlife-apac/react-hooks";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
const SelectConsultationDate = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const {
    control,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm({
    mode: "onSubmit",
    defaultValues: {
      consultationDate: "",
      // consultationTime: "",
    },
  });
  const actions = useDispatch();
  const [showModal, setShowModal] = useState(false);
  // const [openTimeModal, setOpenTimeModal] = useState(false);
  const { profile, isLoggedIn } = useAuth();
  const store = useSelector((state) => {
    return {
      physicalDoctor: state.physicalDoctor,
      dashboard: state.dashboard,
    };
  });
  // const MVP1ONLY = store.dashboard.MVP1ONLY;
  const MV2USERS = store?.dashboard?.MV2USERS;

  const doctorListResponse =
    store?.physicalDoctor?.doctorListResponse?.metadata || {};

  const formData = store?.physicalDoctor?.formData || {};
  const isDateInfoCardShown = store?.physicalDoctor?.isDateInfoCardShown;

  const selectedDoctor = store?.physicalDoctor?.formData?.doctor || {};

  const { setPhysicalDoctorFormData, setDateInfoCard } = useContext(Context);
  const [isSelectedDate, setIsSelectedDate] = useState(false);

  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "consultation date time/visit a doctor/np one",
      previousPage: "describe your symptoms/visit a doctor/np one",
      profile: profile,
      // formName: "Vist a doctor form",
    };
    xdmEdgeSendEvent(data);
  }, []);
  useEffect(() => {
    setIsSelectedDate(
      formData?.preferredDate ? formData?.preferredDate : false
    );
    setValue("consultationDate", formData?.preferredDate || "");
  }, [formData]);

  const handleExitPress = () => {
    if (!isLoggedIn) {
      setTimeout(() => {
        actions({ type: "NUDGE_FLAG_ENABLED", payload: {} });
      }, 500);
    }
    navigation.navigate("BottomNavigator", {
      screen: "360Health",
    });
  };

  const handleNextPress = () => {
    const data = {
      eventType: "interactions", //views
      currentPage: "consultation date time/visit a doctor/np one",
      previousPage: "describe your symptoms/visit a doctor/np one",
      profile: profile,
      // formName: "Vist a doctor form",
      cta: "Next",
      type: "other",
    };
    xdmEdgeSendEvent(data);
    setShowModal(true);
    const data1 = {
      eventType: "views", //views
      currentPage:
        "appointment confirmation/consultation date time/visit a doctor/np one",
      previousPage: "consultation date time/visit a doctor/np one",
      profile: profile,
      formName: "Vist a doctor form",
    };
    xdmEdgeSendEvent(data1);
  };

  const handleAcknowledgePress = (value) => {
    setShowModal(false);

    const formData = store?.physicalDoctor?.formData || {};
    setPhysicalDoctorFormData({
      ...formData,
      preferredDate: value?.consultationDate,
      consultationTime: value?.preferredTime,
    });

    const data = {
      eventType: "interactions", //views
      currentPage:
        "appointment confirmation/consultation date time/visit a doctor/np one",
      previousPage: "consultation date time/visit a doctor/np one",
      profile: profile,
      formName: "Vist a doctor form",
      cta: "Acknowledge",
      type: "other",
    };
    xdmEdgeSendEvent(data);
    navigation.navigate("ConfirmDetails");
  };

  return (
    <View style={styles.main}>
      <CustomHeader
        showBackBtn={true}
        showCloseBtn={true}
        backHandler={() => navigation.goBack(null)}
        headerType="medium"
        subTitle="Select preferred date for the consultation"
        isProgressBar={true}
        initial={6}
        final={8}
        exitHandler={handleExitPress}
      />

      <View
        style={[styles.safearea, { paddingBottom: insets?.bottom || wp(4) }]}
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
                    errMsg={errors?.consultationDate?.message}
                    calendarTitle={"Consultation Date"}
                    onDayPress={(value) => {
                      onChange(value);
                      setIsSelectedDate(value);
                    }}
                    unavailability={selectedDoctor?.unavailabilities}
                    schedules={selectedDoctor?.schedules}
                    currentDate={doctorListResponse?.currentDate}
                    timeGap={doctorListResponse?.gap}
                    isWeekEndsDisabled={
                      !(
                        (Array.isArray(selectedDoctor?.unavailabilities) &&
                          selectedDoctor?.unavailabilities?.length) ||
                        (Array.isArray(selectedDoctor?.schedules) &&
                          selectedDoctor?.schedules?.length)
                      )
                    }
                    {...props}
                  />
                );
              }}
              name="consultationDate"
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
            onPress={handleSubmit(handleNextPress)}
            text="Next"
          />
        </View>
      </View>

      <ValidationModal
        showModal={showModal}
        clickHandler={() => {
          setShowModal(false);
        }}
        title="You will receive an appointment confirmation within 2 business days."
        description="The doctor’s office will call to confirm your appointment."
        primaryButtonText="Acknowledge"
        onPrimaryButtonPress={handleSubmit(handleAcknowledgePress)}
      />
    </View>
  );
};

export default SelectConsultationDate;
