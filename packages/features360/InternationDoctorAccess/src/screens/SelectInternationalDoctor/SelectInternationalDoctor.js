import React, { useState, useContext, useEffect, useRef } from "react";
import { View, FlatList, Animated } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Toast from "react-native-toast-message";
import { useSelector } from "react-redux";
import { isEmpty } from "lodash";
import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { Button } from "@metlife-one/button";
import { DoctorInfoCard } from "@metlife-one/doctorinfocard";
import { DoctorProfile } from "@metlife-one/doctorprofile";
import * as validators from "@metlife-one-nepal/validators";
import { thousandsSeparatorDigit } from "@metlife-one/helper";
import { Loader } from "@metlife-one/loader";
import styles from "./SelectInternationalDoctorStyles";
import { Context } from "../../options/context";

const SelectInternationalDoctor = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const scrolling = useRef(new Animated.Value(0)).current;
  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(1);

  const [paddingBottom, setPaddingBottom] = useState(0);

  const [showDocProfile, setShowDocProfile] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [doctorProfile, setDoctorProfile] = useState({});
  const [selectedDoctor, setSelectedDoctor] = useState({});

  const store = useSelector((state) => {
    return {
      internationalDoctor: state?.internationalDoctor,
    };
  });

  const formData = store?.internationalDoctor?.formData || {};
  const medicalConcern = formData?.medicalConcern || {};

  const { getDoctorsList, setInternationalDoctorFormData } =
    useContext(Context);

  useEffect(() => {
    setLoading(true);

    getDoctorsList(
      { medicalConcern: medicalConcern?.slug || "" },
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
      setInternationalDoctorFormData({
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
        <View
          style={[
            styles.container,
            {
              paddingBottom: insets?.bottom || wp(4),
            },
          ]}
        >
          <Animated.ScrollView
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
                    setPaddingBottom(25);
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
          >
            <FlatList
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 20 }}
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
                    doctorName={item?.name || ""}
                    specialities={
                      isEmpty(item?.specialities)
                        ? ""
                        : item?.specialities[0]?.title +
                          (item?.specialities?.length >= 2
                            ? ` & ${item?.specialities?.length - 1} more`
                            : "")
                    }
                    nmcNumber={false}
                    hospital={item?.medical_institute || ""}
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
          </Animated.ScrollView>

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
            final={6}
            exitHandler={handleExitPress}
          />

          <View style={styles.bottom}>
            <Button onPress={handleNextButtonPress} text="Next" />
          </View>

          <DoctorProfile
            showModal={showDocProfile}
            clickHandler={() => setShowDocProfile(false)}
            docName={doctorProfile?.name || ""}
            nmcNumber={false}
            hospital={doctorProfile?.medical_institute || ""}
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

export default SelectInternationalDoctor;
