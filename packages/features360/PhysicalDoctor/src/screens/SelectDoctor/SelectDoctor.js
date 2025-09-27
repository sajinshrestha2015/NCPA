import React, { useState, useEffect, useContext, useRef } from "react";
import { View, FlatList, Animated } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-toast-message";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { Button } from "@metlife-one/button";
import { DoctorInfoCard } from "@metlife-one/doctorinfocard";
import { DoctorProfile } from "@metlife-one/doctorprofile";
import * as validators from "@metlife-one-nepal/validators";
import { thousandsSeparatorDigit, xdmEdgeSendEvent } from "@metlife-one/helper";
import { Loader } from "@metlife-one/loader";
import { NoData } from "@metlife-one/nodata";
import * as assets from "@metlife-one/assets";
import { Controller, useForm } from "react-hook-form";
import { isEmpty } from "lodash";
import styles from "./SelectDoctorStyles";
import { Context } from "../../options/context";
import { TimeSelector } from "@metlife-one/timeselector/src";
import { useAuth } from "@metlife-apac/react-hooks";

const SelectDoctor = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const actions = useDispatch();
  const scrolling = useRef(new Animated.Value(0)).current;
  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(1);

  const [paddingBottom, setPaddingBottom] = useState(0);

  const [showDocProfile, setShowDocProfile] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState({});
  const [doctorProfile, setDoctorProfile] = useState({});

  const { getDoctorsList, setPhysicalDoctorFormData } = useContext(Context);

  const store = useSelector((state) => {
    return {
      physicalDoctor: state.physicalDoctor,
    };
  });

  const formData = store?.physicalDoctor?.formData || {};
  const hospital = formData?.medicalInstitution?.slug || "";
  const medical_concern = formData?.medicalConcern || {};
  const { profile, isLoggedIn } = useAuth();
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "select doctor/visit a doctor/np one",
      previousPage: "select a hospital/visit a doctor/np one",
      profile: profile,
      // formName: "Vist a doctor form",
    };
    xdmEdgeSendEvent(data);
  }, []);
  useEffect(() => {
    let params = {
      hospital,
      medical_concern,
    };

    setLoading(true);

    getDoctorsList(params, {
      onSuccess: (res) => {
        setLoading(false);
        setDoctors(res?.data?.data || []);
      },
      onFailure: (err) => {
        setLoading(false);
      },
    });
  }, [hospital]);

  const handleViewProfilePress = (doctor) => {
    setDoctorProfile(doctor);
    const data = {
      eventType: "views", //views
      currentPage: "doctor's profile/select doctor/visit a doctor/np one",
      previousPage: "select doctor/visit a doctor/np one",
    };
    xdmEdgeSendEvent(data);
    setShowDocProfile(true);
  };

  const handleSelectDoctor = (doctor, data = false) => {
    if (selectedDoctor?.name === doctor?.name) {
      const data = data
        ? data
        : {
            eventType: "interactions", //views
            currentPage: "select doctor step2/visit a doctor/np one",
            previousPage:
              "select your medical concern step1/visit a doctor/np one",
            cta: "Unselect: " + doctor?.name,
            profile: profile,
            // formName: "Vist a doctor form",
          };
      xdmEdgeSendEvent(data);
      setSelectedDoctor({});
    } else {
      const data = data
        ? data
        : {
            eventType: "interactions", //views
            currentPage: "select doctor step2/visit a doctor/np one",
            previousPage:
              "select your medical concern step1/visit a doctor/np one",
            cta: "Select: " + doctor?.name,
            profile: profile,
            // formName: "Vist a doctor form",
          };
      xdmEdgeSendEvent(data);
      setSelectedDoctor(doctor);
    }

    setShowDocProfile(false);
  };

  const handleNextButtonPress = () => {
    if (validators.isNotEmptyObject(selectedDoctor)) {
      setPhysicalDoctorFormData({
        ...formData,
        doctor: selectedDoctor,
      });
      const data = {
        eventType: "interactions", //views
        currentPage: "select doctor/visit a doctor/np one",
        previousPage: "select a hospital/visit a doctor/np one",
        profile: profile,
        // formName: "Vist a doctor form",
        cta: "Next",
      };
      xdmEdgeSendEvent(data);
      navigation.navigate("PatientInformation");
    } else {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1: "Please select a doctor.",
      });
    }
  };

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

  const renderListEmptyComponent = () => !loading && <NoData />;

  return (
    <>
      {loading && <Loader type="Preloader" />}

      <View style={styles.container}>
        <AnimationScrollHeader
          handleImageHeight={(i) => {
            setPadding(i);
          }}
          scrolling={scrolling}
          numberOfLines={numOfLines}
          showBackBtn={true}
          showCloseBtn={true}
          backHandler={() => navigation.goBack(null)}
          headerType="medium"
          subTitle="Select a doctor"
          isProgressBar={true}
          initial={3}
          final={8}
          exitHandler={handleExitPress}
        />

        <View
          style={[
            styles.safearea,
            {
              paddingBottom: insets?.bottom || wp(4),
            },
          ]}
        >
          <View style={styles.container}>
            <Animated.FlatList
              contentContainerStyle={{
                paddingTop: padding + hp(2),
                paddingBottom: paddingBottom,
                flexGrow: 1,
              }}
              onScroll={Animated.event(
                [
                  {
                    nativeEvent: {
                      contentOffset: {
                        y: scrolling,
                      },
                    },
                  },
                ],
                {
                  useNativeDriver: true,
                  listener: (event) => {
                    const offsetY = event.nativeEvent.contentOffset.y;
                    if (offsetY > 0) {
                      setPaddingBottom(35);
                      setNumOfLines(1);
                    } else {
                      setPaddingBottom(0);
                      setNumOfLines(5);
                    }
                  },
                }
              )}
              scrollEventThrottle={16}
              showsVerticalScrollIndicator={false}
              style={{ backgroundColor: assets.neutralLightColor }}
              data={doctors.sort((a, b) => {
                if (a?.previous_consulted !== b?.previous_consulted) {
                  return b?.previous_consulted - a?.previous_consulted;
                } else {
                  return b?.last_consulted - a?.last_consulted;
                }
              })}
              keyExtractor={(item, index) => `${index}${item?.name || ""}`}
              renderItem={({ item }) => (
                <View style={styles.wrapCard}>
                  <DoctorInfoCard
                    doctorName={item?.name}
                    specialities={
                      isEmpty(item?.specialities)
                        ? ""
                        : item?.specialities[0]?.title +
                          (item?.specialities?.length >= 2
                            ? ` & ${item?.specialities?.length - 1} more`
                            : "")
                    }
                    nmcNumber={item?.nmc_number}
                    fee={thousandsSeparatorDigit(item?.consultation_charge)}
                    showStatusTxt={
                      item?.last_consulted === 1 ||
                      item?.previous_consulted === 1
                    }
                    lastConsulted={item?.last_consulted === 1}
                    previouslyConsulted={item?.previous_consulted === 1}
                    onPressViewProfile={() => {
                      const data = {
                        eventType: "interactions", //views
                        currentPage: "select doctor/visit a doctor/np one",
                        previousPage: "select a hospital/visit a doctor/np one",
                        profile: profile,
                        // formName: "Vist a doctor form",
                        cta: "View profile",
                        type: "other",
                      };
                      xdmEdgeSendEvent(data);
                      handleViewProfilePress(item);
                    }}
                    onPress={() => handleSelectDoctor(item)}
                    cardSelected={selectedDoctor?.name === item?.name}
                    doctorImage={item?.photo}
                    doctorGender={item?.gender}
                  />
                </View>
              )}
              ListEmptyComponent={renderListEmptyComponent}
            />
          </View>

          <View style={styles.bottom}>
            <Button onPress={handleNextButtonPress} text="Next" />
          </View>

          <DoctorProfile
            showModal={showDocProfile}
            clickHandler={() => setShowDocProfile(false)}
            docName={doctorProfile?.name}
            nmcNumber={doctorProfile?.nmc_number}
            qualificationList={doctorProfile?.qualification}
            fee={doctorProfile?.consultation_charge}
            docSpeciality={doctorProfile?.specialities}
            selected={selectedDoctor?.name === doctorProfile?.name}
            onSelectPress={(v) => {
              let data = {};
              if (v) {
                data = {
                  eventType: "interactions", //views
                  currentPage:
                    "doctor's profile/select doctor/visit a doctor/np one",
                  previousPage: "select doctor/visit a doctor/np one",
                  profile: profile,
                  // formName: "Vist a doctor form",
                  cta: "Unselect",
                };
              } else {
                data = {
                  eventType: "interactions", //views
                  currentPage:
                    "doctor's profile/select doctor/visit a doctor/np one",
                  previousPage: "select doctor/visit a doctor/np one",
                  profile: profile,
                  // formName: "Vist a doctor form",
                  cta: "Select",
                };
              }
              handleSelectDoctor(doctorProfile, data);
            }}
            image={doctorProfile?.photo}
            experienceList={doctorProfile?.experience}
            trainingList={doctorProfile?.training}
            docGender={doctorProfile?.gender}
          />
        </View>
      </View>
    </>
  );
};

export default SelectDoctor;
