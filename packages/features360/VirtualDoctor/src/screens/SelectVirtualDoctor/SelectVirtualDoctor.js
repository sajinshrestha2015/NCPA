import { Text, View, FlatList, Animated, Dimensions } from "react-native";
import React, { useState, useContext, useEffect, useRef } from "react";
import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { Button } from "@metlife-one/button";
import styles from "./SelectVirtualDoctorStyles";
import { DoctorInfoCard } from "@metlife-one/doctorinfocard";
import { DoctorProfile } from "@metlife-one/doctorprofile";
import { endTime } from "@metlife-one/adobeanalytics/src/analytics";
import Toast from "react-native-toast-message";
import { useSelector } from "react-redux";
import { Context } from "../../options/context";
import * as validators from "@metlife-one-nepal/validators";
import { thousandsSeparatorDigit } from "@metlife-one/helper";
import { Loader } from "@metlife-one/loader";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";
import { isEmpty } from "lodash";
const SelectVirtualDoctor = ({ navigation, ...props }) => {
  const [showDocProfile, setShowDocProfile] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [doctorProfile, setDoctorProfile] = useState({});
  const [selectedDoctor, setSelectedDoctor] = useState({});

  const insets = useSafeAreaInsets();

  const scrolling = useRef(new Animated.Value(0)).current;
  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(0);

  const [paddingBottom, setPaddingBottom] = useState(0);

  const store = useSelector((state) => {
    return {
      virtualDoctor: state?.virtualDoctor,
    };
  });
  const formData = store?.virtualDoctor?.formData || {};
  const medicalConcern = formData?.medicalConcern || {};

  const { getDoctorsList, setVirtualDoctorFormData } = useContext(Context);

  useEffect(() => {
    setLoading(true);

    getDoctorsList(
      { medical_concern: medicalConcern || {} },
      {
        onSuccess: (res) => {
          setLoading(false);
          setDoctors(res?.data?.data || []);
        },
        onFailure: (err) => {
          setLoading(false);
        },
      }
    );
  }, [medicalConcern?.slug]);

  const handleSelectDoctor = (doctor) => {
    if (selectedDoctor?.name === doctor?.name) {
      setSelectedDoctor({});
    } else {
      setSelectedDoctor(doctor);
    }

    setShowDocProfile(false);
  };

  const handleViewProfilePress = (doctor) => {
    setDoctorProfile(doctor);
    setShowDocProfile(true);
  };

  const handleNextButtonPress = () => {
    if (validators.isNotEmptyObject(selectedDoctor)) {
      setVirtualDoctorFormData({
        ...formData,
        doctor: selectedDoctor,
      });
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
    navigation.navigate("BottomNavigator", {
      screen: "360Health",
    });
  };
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
          subTitle="Select doctor"
          isProgressBar={true}
          initial={2}
          final={7}
          exitHandler={handleExitPress}
        />
        <View
          style={[styles.safearea, { paddingBottom: insets?.bottom || wp(4) }]}
        >
          <View style={styles.container}>
            <Animated.FlatList
              contentContainerStyle={{
                paddingTop: padding + hp(2),
                paddingBottom: paddingBottom,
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
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item, index }) => (
                <View style={styles.wrapCard}>
                  <DoctorInfoCard
                    doctorName={item?.name || ""}
                    specialities={
                      isEmpty(item?.specialities)
                        ? ""
                        : item?.specialities[0]?.title +
                          (item?.specialities?.length >= 2
                            ? ` & ${item?.specialities?.length - 1} more`
                            : "")
                    }
                    nmcNumber={item?.nmc_number || ""}
                    fee={thousandsSeparatorDigit(
                      item?.consultation_charge || 0
                    )}
                    showStatusTxt={
                      item?.last_consulted === 1 ||
                      item?.previous_consulted === 1
                    }
                    lastConsulted={item?.last_consulted === 1 ? true : false}
                    previouslyConsulted={
                      item?.previous_consulted === 1 ? true : false
                    }
                    onPressViewProfile={() => handleViewProfilePress(item)}
                    onPress={() => handleSelectDoctor(item)}
                    cardSelected={selectedDoctor?.name === item?.name}
                    doctorImage={item?.photo || null}
                    doctorGender={item?.gender}
                  />
                </View>
              )}
            />
          </View>

          <View style={styles.bottom}>
            <Button onPress={handleNextButtonPress} text="Next" />
          </View>

          <DoctorProfile
            showModal={showDocProfile}
            clickHandler={() => setShowDocProfile(false)}
            docName={doctorProfile?.name || ""}
            nmcNumber={doctorProfile?.nmc_number || ""}
            qualificationList={doctorProfile?.qualification || ""}
            fee={doctorProfile?.consultation_charge || ""}
            docSpeciality={doctorProfile?.specialities || []}
            selected={selectedDoctor?.name === doctorProfile?.name}
            onSelectPress={() => handleSelectDoctor(doctorProfile)}
            image={doctorProfile?.photo || null}
            experienceList={doctorProfile?.experience || ""}
            trainingList={doctorProfile?.training || ""}
            docGender={doctorProfile?.gender}
          />
        </View>
      </View>
    </>
  );
};

export default SelectVirtualDoctor;
