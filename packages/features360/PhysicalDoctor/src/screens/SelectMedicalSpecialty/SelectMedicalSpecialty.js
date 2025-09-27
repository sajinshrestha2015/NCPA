import React, { useState, useContext, useEffect, useRef } from "react";
import { View, ScrollView, Animated } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-toast-message";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import DropShadow from "react-native-drop-shadow";

import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { Button } from "@metlife-one/button";
import { StickyCard } from "@metlife-one/stickycard";
import { AccordianList } from "@metlife-one/accordianlist";
import { AccordianSubList } from "@metlife-one/accordiansublist";
import * as validators from "@metlife-one-nepal/validators";
import { Loader } from "@metlife-one/loader";
import { useAuth } from "@metlife-apac/react-hooks";

import { Context } from "../../options/context";
import styles from "./SelectMedicalSpecialtyStyles";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
const SelectMedicalSpecialty = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const actions = useDispatch();
  const scrolling = useRef(new Animated.Value(0)).current;
  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(1);

  const [isScrollViewEnabled, setIsScrollViewEnabled] = useState(false);

  const store = useSelector((state) => {
    return { physicalDoctor: state.physicalDoctor };
  });

  const formData = store?.physicalDoctor?.formData || {};
  const { specialMedicalResponse, response } = store?.physicalDoctor || {};

  const { setPhysicalDoctorFormData, getAllPreviousMedicalConcerns } =
    useContext(Context);

  const { profile, isLoggedIn } = useAuth();

  const [accordian, setAccordian] = useState({
    one: false,
    two: false,
    three: true,
  });

  const [selectedMedicalConcern, setSelectedMedicalConcern] = useState({});
  const [isStickyShown, setIsStickyShown] = useState(false);
  const [prevMedicalResponse, setPreviousMedicalResponse] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "select medical concern or specialty/visit a doctor/np one",
      previousPage: "home/visit a doctor/np one",
      profile: profile,
      // formName: "Vist a doctor form",
    };
    xdmEdgeSendEvent(data);
    if (profile?.userName && profile?.userName !== "") {
      setLoading(true);

      getAllPreviousMedicalConcerns(
        {},
        {
          onSuccess: (res) => {
            setLoading(false);

            setPreviousMedicalResponse(res?.data?.data || []);
          },
          onFailure: (err) => {
            setLoading(false);
          },
        }
      );
    }
  }, []);

  const handleSelectCheckbox = (medical, testType) => {
    Toast.hide();

    const newSelectedMedicalConcern = { ...medical, testType };

    if (selectedMedicalConcern?.slug === medical?.slug) {
      setIsStickyShown(false);
      setSelectedMedicalConcern({});
    } else {
      setIsStickyShown(true);
      setSelectedMedicalConcern(newSelectedMedicalConcern);
    }
  };

  const handleNextPress = () => {
    const data = {
      eventType: "interactions", //views
      currentPage: "select medical concern or specialty/visit a doctor/np one",
      previousPage: "home/visit a doctor/np one",
      profile: profile,
      // formName: "Vist a doctor form",
      cta: "Next",
      type: "other",
    };
    xdmEdgeSendEvent(data);
    if (validators.isNotEmptyObject(selectedMedicalConcern)) {
      setPhysicalDoctorFormData({
        ...formData,
        medicalConcern: selectedMedicalConcern,
      });
      navigation.navigate("SelectHospital");
    } else {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1: "Please select a medical concern or specialty.",
      });
    }
  };

  const handleExitPress = () => {
    const data = {
      eventType: "interactions", //views
      currentPage: "select medical concern or specialty/visit a doctor/np one",
      previousPage: "home/visit a doctor/np one",
      profile: profile,
      // formName: "Vist a doctor form",
      cta: "Cross",
      type: "other",
    };
    xdmEdgeSendEvent(data);
    setTimeout(() => {
      if (!isLoggedIn) {
        actions({ type: "NUDGE_FLAG_ENABLED", payload: {} });
      }
    }, 500);

    navigation.goBack(null);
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
          backHandler={() => {
            if (!isLoggedIn) {
              actions({ type: "NUDGE_FLAG_ENABLED", payload: {} });
            }
            navigation.goBack(null);
          }}
          headerType="medium"
          subTitle="Select your medical concern or specialty"
          isProgressBar={true}
          initial={1}
          final={8}
          exitHandler={handleExitPress}
        />

        <View
          style={[styles.safearea, { paddingBottom: insets?.bottom || wp(4) }]}
        >
          <Animated.ScrollView
            contentContainerStyle={{ paddingTop: padding + hp(1) }}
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
                    setIsScrollViewEnabled(true);
                    setNumOfLines(1);
                  } else {
                    setNumOfLines(5);
                    setIsScrollViewEnabled(false);
                  }
                },
              }
            )}
            scrollEventThrottle={16}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            {Array.isArray(prevMedicalResponse) &&
              prevMedicalResponse?.length > 0 && (
                <AccordianList
                  onToggle={(v) => {
                    if (v == true) {
                      const data = {
                        eventType: "interactions", //views
                        currentPage:
                          "select medical concern or specialty/visit a doctor/np one",
                        previousPage: "home/visit a doctor/np one",
                        profile: profile,
                        // formName: "Vist a doctor form",
                        cta: "Previous:Add",
                        type: "other", //<other/download/exit>
                      };
                      xdmEdgeSendEvent(data);

                      setAccordian({
                        one: v,
                        two: !v,
                        three: !v,
                      });
                    } else {
                      const data = {
                        eventType: "interactions", //views
                        currentPage:
                          "select medical concern or specialty/visit a doctor/np one",
                        previousPage: "home/visit a doctor/np one",
                        profile: profile,
                        // formName: "Vist a doctor form",
                        cta: "Previous:Minus",
                        type: "other", //<other/download/exit>
                      };
                      xdmEdgeSendEvent(data);
                    }
                  }}
                  title={"Previous medical concerns"}
                  show={accordian.one}
                  data={prevMedicalResponse || []}
                  renderItem={({ item }) => {
                    return (
                      <AccordianSubList
                        onPress={() =>
                          navigation.navigate("DetailScreen", {
                            item,
                            selectedMedicalConcern,
                            handleSelectCheckbox,
                            type: item?.speciality
                              ? "speciality"
                              : "medicalConcern",
                          })
                        }
                        selected={item?.name === selectedMedicalConcern?.name}
                        title={item?.name}
                        onSelectRadio={() =>
                          handleSelectCheckbox(
                            item,
                            item?.speciality ? "speciality" : "medicalConcern"
                          )
                        }
                      />
                    );
                  }}
                />
              )}

            <AccordianList
              onToggle={(v) => {
                if (v == true) {
                  const data = {
                    eventType: "interactions", //views
                    currentPage:
                      "select medical concern or specialty/visit a doctor/np one",
                    previousPage: "home/visit a doctor/np one",
                    profile: profile,
                    // formName: "Vist a doctor form",
                    cta: "Speciality:Add",
                    type: "other", //<other/download/exit>
                  };
                  xdmEdgeSendEvent(data);
                  setAccordian({
                    one: !v,
                    two: v,
                    three: !v,
                  });
                } else {
                  const data = {
                    eventType: "interactions", //views
                    currentPage:
                      "select medical concern or specialty/visit a doctor/np one",
                    previousPage: "home/visit a doctor/np one",
                    profile: profile,
                    // formName: "Vist a doctor form",
                    cta: "Speciality:Minus",
                    type: "other", //<other/download/exit>
                  };
                  xdmEdgeSendEvent(data);
                }
              }}
              title={"Speciality"}
              show={accordian.two}
              data={specialMedicalResponse?.data || []}
              renderItem={({ item }) => {
                return (
                  <AccordianSubList
                    onPress={() =>
                      navigation.navigate("DetailScreen", {
                        item,
                        selectedMedicalConcern,
                        handleSelectCheckbox,
                        type: "speciality",
                      })
                    }
                    selected={item?.name === selectedMedicalConcern?.name}
                    title={item?.name}
                    onSelectRadio={() =>
                      handleSelectCheckbox(item, "speciality")
                    }
                  />
                );
              }}
            />

            <AccordianList
              onToggle={(v) => {
                if (v == true) {
                  const data = {
                    eventType: "interactions", //views
                    currentPage:
                      "select medical concern or specialty/visit a doctor/np one",
                    previousPage: "home/visit a doctor/np one",
                    profile: profile,
                    // formName: "Vist a doctor form",
                    cta: "Common:Add",
                    type: "other", //<other/download/exit>
                  };
                  xdmEdgeSendEvent(data);
                  setAccordian({
                    one: !v,
                    two: !v,
                    three: v,
                  });
                } else {
                  const data = {
                    eventType: "interactions", //views
                    currentPage:
                      "select medical concern or specialty/visit a doctor/np one",
                    previousPage: "home/visit a doctor/np one",
                    profile: profile,
                    // formName: "Vist a doctor form",
                    cta: "Common:Minus",
                    type: "other", //<other/download/exit>
                  };
                  xdmEdgeSendEvent(data);
                }
              }}
              title={"Common health concerns"}
              show={accordian.three}
              data={response?.data || []}
              renderItem={({ item }) => {
                return (
                  <AccordianSubList
                    onPress={() =>
                      navigation.navigate("DetailScreen", {
                        item,
                        selectedMedicalConcern,
                        handleSelectCheckbox,
                        type: "medicalConcern",
                      })
                    }
                    selected={item?.name === selectedMedicalConcern?.name}
                    title={item?.name}
                    onSelectRadio={() =>
                      handleSelectCheckbox(item, "medicalConcern")
                    }
                  />
                );
              }}
            />
          </Animated.ScrollView>

          <View style={styles.BottomView}>
            <View style={styles.BottomViewBox}>
              {isStickyShown && (
                <StickyCard
                  text={"Selected Medical Concern or Specialty"}
                  value={selectedMedicalConcern?.name}
                />
              )}
              <DropShadow
                style={{
                  shadowColor: "#000",
                  shadowOffset: {
                    width: 0,
                    height: -5,
                  },
                  shadowOpacity:
                    isScrollViewEnabled && !isStickyShown ? 0.1 : 0,
                  shadowRadius: 5,
                }}
              >
                <View style={styles.btnWrap}>
                  <Button
                    testID="selectMedicalSpecialty-next-btn"
                    accessibilityLabel="selectMedicalSpecialty-next-btn"
                    onPress={handleNextPress}
                    text="Next"
                  />
                </View>
              </DropShadow>
            </View>
          </View>
        </View>
      </View>
    </>
  );
};

export default SelectMedicalSpecialty;
