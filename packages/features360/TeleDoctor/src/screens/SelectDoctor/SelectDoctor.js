import React, { useState, useContext, useEffect, useRef } from "react";
import { View, FlatList, Animated, Dimensions, Text } from "react-native";
import { useSelector } from "react-redux";
import Toast from "react-native-toast-message";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { isEmpty } from "lodash";
import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { Button } from "@metlife-one/button";
import { DoctorInfoCard } from "@metlife-one/doctorinfocard";
import { DoctorProfile } from "@metlife-one/doctorprofile";
import { thousandsSeparatorDigit, xdmEdgeSendEvent } from "@metlife-one/helper";
import { InfoCard } from "@metlife-one/infocard";
import * as assets from "@metlife-one/assets";
import * as validators from "@metlife-one-nepal/validators";
import { Loader } from "@metlife-one/loader";
import { Context } from "../../options/context";
import styles from "./SelectDoctorStyles";
import { useAuth } from "@metlife-apac/react-hooks";
import { endTime } from "@metlife-one/adobeanalytics/src/analytics";
import { NoData } from "@metlife-one/nodata/src";

const SelectDoctor = ({ navigation }) => {
  const { profile } = useAuth();
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "select doctor step2/tele doc/np one",
      previousPage: "select your medical concern/tele doc/np one",
      profile: profile,
      formName: "Tele Doctor Form",
    };
    xdmEdgeSendEvent(data);
  }, []);
  const insets = useSafeAreaInsets();

  const scrolling = useRef(new Animated.Value(0)).current;
  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(0);

  const [paddingBottom, setPaddingBottom] = useState(0);

  const [showDocProfile, setShowDocProfile] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState({});
  const [doctorProfile, setDoctorProfile] = useState({});

  const { getDoctorsList, setTeleDoctorFormData } = useContext(Context);

  const store = useSelector((state) => {
    return {
      teleDoctor: state.teleDoctor,
    };
  });

  const formData = store?.teleDoctor?.formData || {};
  const speciality = formData?.medicalConcern?.slug || "";
  useEffect(() => {
    const payload = {
      medicalConcern: speciality,
    };

    setLoading(true);
    getDoctorsList(payload, {
      onSuccess: (res) => {
        setLoading(false);
        setDoctors(res?.data?.data || []);
      },
      onFailure: (err) => {
        setLoading(false);
      },
    });
  }, [speciality]);

  const handleViewProfilePress = (doctor) => {
    setDoctorProfile(doctor);
    const data = {
      eventType: "views", //views
      currentPage: "doctor's profile/select doctor/tele doc/np one",
      previousPage: "select doctor/tele doc/np one",
    };
    xdmEdgeSendEvent(data);
    setDoctorProfile(doctor);
    setShowDocProfile(true);
  };

  const handleSelectDoctor = (doctor, data = false) => {
    if (selectedDoctor?.name === doctor?.name) {
      const data = data
        ? data
        : {
            eventType: "interactions", //views
            currentPage: "select doctor step2/tele doc/np one",
            previousPage: "select your medical concern step1/tele doc/np one",
            cta: "Unselect: " + doctor?.name,
            profile: profile,
          };
      xdmEdgeSendEvent(data);
      setSelectedDoctor({});
    } else {
      const data = data
        ? data
        : {
            eventType: "interactions", //views
            currentPage: "select doctor step2/tele doc/np one",
            previousPage: "select your medical concern step1/tele doc/np one",
            cta: "Select: " + doctor?.name,
            profile: profile,
          };
      xdmEdgeSendEvent(data);
      setSelectedDoctor(doctor);
    }

    setShowDocProfile(false);
  };

  const handleNextButtonPress = () => {
    if (validators.isNotEmptyObject(selectedDoctor)) {
      setTeleDoctorFormData({
        ...formData,
        doctor: selectedDoctor,
      });
      const data = {
        eventType: "interactions", //views
        currentPage: "select doctor/tele doc/np one",
        previousPage: "select a hospital/tele doc/np one",
        profile: profile,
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
    endTime();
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
          initial={2}
          final={7}
          exitHandler={handleExitPress}
        />

        <View
          //  onLayout={onLayout}
          style={[styles.safearea, { paddingBottom: insets?.bottom || wp(4) }]}
        >
          {/* <View style={{ margin: wp(4) }}>
            <InfoCard>
              <Text
                style={[
                  assets?.fontStyles?.secondary,
                  {
                    color: assets?.textDarkColor,
                    lineHeight: 19,
                    fontFamily: assets.fontFamily.NotoSans.Regular,
                  },
                ]}
              >
                Consultation fee will be covered by MetLife till{" "}
                <Text style={{ fontFamily: assets.fontFamily.NotoSans.Bold }}>
                  14th Oct 2023
                </Text>
              </Text>
            </InfoCard>
          </View> */}

          <View style={styles.container}>
            <Animated.FlatList
              ListEmptyComponent={renderListEmptyComponent}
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
                      setPaddingBottom(30);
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
              keyExtractor={(item, index) => `${index}${item?.name || "name"}`}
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
                        currentPage: "select doctor/tele doc/np one",
                        previousPage: "select a hospital/tele doc/np one",
                        profile: profile,
                        formName: "Tele Doctor Form",
                        cta: "View profile",
                        type: "other",
                      };
                      xdmEdgeSendEvent(data);
                      handleViewProfilePress(item);
                    }}
                    onPress={() => handleSelectDoctor(item)}
                    cardSelected={selectedDoctor?.name === item?.name}
                    doctorImage={item?.photo}
                  />
                </View>
              )}
            ></Animated.FlatList>
          </View>

          <View style={styles.bottom}>
            <Button onPress={handleNextButtonPress} text="Next" />
          </View>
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
                currentPage: "doctor's profile/select doctor/tele doc/np one",
                previousPage: "select doctor/tele doc/np one",
                profile: profile,
                formName: "Tele Doctor Form",
                cta: "Unselect",
              };
            } else {
              data = {
                eventType: "interactions", //views
                currentPage: "doctor's profile/select doctor/tele doc/np one",
                previousPage: "select doctor/tele doc/np one",
                profile: profile,
                formName: "Tele Doctor Form",
                cta: "Select",
              };
            }
            handleSelectDoctor(doctorProfile, data);
          }}
          image={doctorProfile?.photo}
          experienceList={doctorProfile?.experience}
          trainingList={doctorProfile?.training}
        />
      </View>
    </>
  );
};

export default SelectDoctor;
