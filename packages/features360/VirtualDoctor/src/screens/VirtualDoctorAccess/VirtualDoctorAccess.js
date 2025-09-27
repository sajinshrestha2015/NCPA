import React, { useState, useEffect, useContext, useRef } from "react";
import { View, Animated } from "react-native";
import Toast from "react-native-toast-message";
import * as validators from "@metlife-one-nepal/validators";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { isArray } from "lodash";
import { useSelector } from "react-redux";
import DropShadow from "react-native-drop-shadow";

import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { AccordianList } from "@metlife-one/accordianlist";
import { AccordianSubList } from "@metlife-one/accordiansublist";
import { Button } from "@metlife-one/button";
import { StickyCard } from "@metlife-one/stickycard";
import { Context } from "../../options/context";
import { Loader } from "@metlife-one/loader";
import { useAuth } from "@metlife-apac/react-hooks";
import { isEmpty } from "lodash";
import style from "./VirtualDoctorAccess.styles";
import { opinatDecode } from "@metlife-one/healthypushreminder/src/screens/HealthyPushReminderList/opinat";
import OptinatWebview from "@metlife-one/opinatwebview";
const VirtualDoctorAccess = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const scrolling = useRef(new Animated.Value(0)).current;
  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(1);
  const [openOpinatModal, setOpenOpinatModal] = useState(false);
  const [isScrollViewEnabled, setIsScrollViewEnabled] = useState(false);

  const store = useSelector((state) => {
    return { virtualDoctor: state.virtualDoctor };
  });

  const {
    setVirtualDoctorFormData,
    getAllPreviousTestLists,
    specialityMedicalConcerns,
  } = useContext(Context);

  const [previousTest, setPreviousTest] = useState(
    store?.virtualDoctor?.prevTestResponse?.data
  );

  const [allTest, setAllTest] = useState(store?.virtualDoctor?.response?.data);
  const [allSpecialityTest, setAllSpecialityTest] = useState(
    store?.virtualDoctor?.specialMedicalResponse?.data
  );

  const [accordian, setAccordian] = useState({
    one: false,
    two: false,
    three: true,
  });

  const { profile, isLoggedIn } = useAuth();

  const [selectedMedicalConcern, setSelectedMedicalConcern] = useState({});

  const [loading, setLoading] = useState(false);
  const [isStickyShown, setIsStickyShown] = useState(false);

  useEffect(() => {
    if (profile?.userName && profile?.userName !== "") {
      setLoading(true);

      getAllPreviousTestLists(
        {},
        {
          onSuccess: (res) => {
            setLoading(false);
            setPreviousTest(res?.data?.data || []);
          },
          onFailure: (err) => {
            setLoading(false);
          },
        }
      );
    }
  }, []);

  const handleExitPress = () => {
    navigation.navigate("BottomNavigator", {
      screen: "360Health",
    });
  };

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
    if (validators.isNotEmptyObject(selectedMedicalConcern)) {
      const formData = store?.virtualDoctor?.formData || {};
      setVirtualDoctorFormData({
        ...formData,
        medicalConcern: selectedMedicalConcern,
      });
      navigation.navigate("SelectVirtualDoctor");
    } else {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1: "Please select your medical concern.",
      });
    }
  };

  useEffect(() => {
    const prevtest = isArray(store?.virtualDoctor?.prevTestResponse?.data)
      ? store?.virtualDoctor?.prevTestResponse?.data
      : [];
    const newPrevTest = prevtest.map((test) => {
      return { ...test, selected: false };
    });

    const alltest = isArray(store?.virtualDoctor?.response?.data)
      ? store?.virtualDoctor?.response?.data
      : [];
    const newAllTest = alltest.map((test) => {
      return { ...test, selected: false };
    });

    const allSpecialitytest = isArray(store?.virtualDoctor?.response?.data)
      ? store?.virtualDoctor?.specialMedicalResponse?.data
      : [];
    const newAllSpecialityTest = allSpecialitytest.map((test) => {
      return { ...test, selected: false };
    });

    setPreviousTest(newPrevTest);
    setAllTest(newAllTest);
    setAllSpecialityTest(newAllSpecialityTest);
  }, [
    store?.virtualDoctor?.prevTestResponse,
    store?.virtualDoctor?.response,
    store?.virtualDoctor?.specialMedicalResponse,
  ]);

  return (
    <>
      {loading && <Loader type="Preloader" />}
      <View style={style.mainContainer}>
        <AnimationScrollHeader
          handleImageHeight={(i) => {
            setPadding(i);
          }}
          scrolling={scrolling}
          numberOfLines={numOfLines}
          showBackBtn={true}
          showCloseBtn={true}
          backHandler={() => {
            if (isLoggedIn) {
              opinatDecode(profile?.vasHealthSubscriberId, () => {
                setOpenOpinatModal(true);
              });
            }
            navigation.navigate("BottomNavigator", {
              screen: "360Health",
            });
          }}
          headerType="medium"
          subTitle="Select your medical concern or specialty"
          isProgressBar={true}
          initial={1}
          final={7}
          exitHandler={handleExitPress}
        />

        <View
          style={[style.safearea, { paddingBottom: insets?.bottom || wp(5) }]}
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
          >
            {!isEmpty(previousTest) && (
              <AccordianList
                onToggle={(v) => {
                  if (v == true) {
                    setAccordian({
                      one: v,
                      two: !v,
                      three: !v,
                    });
                  }
                }}
                title={"Previous medical concerns"}
                show={accordian.one}
                data={previousTest}
                renderItem={({ item }) => {
                  return (
                    <AccordianSubList
                      onPress={() =>
                        navigation.navigate("DetailScreen", {
                          item: { speciality: false, ...item },

                          selectedMedicalConcern,
                          handleSelectCheckbox,
                        })
                      }
                      selected={item?.name === selectedMedicalConcern?.name}
                      title={item.name}
                      onSelectRadio={() =>
                        handleSelectCheckbox(
                          item,
                          item?.speciality ? "speciality" : "medicalConcern"
                        )
                      }
                    />
                  );
                }}
              ></AccordianList>
            )}
            <AccordianList
              onToggle={(v) => {
                if (v == true) {
                  setAccordian({
                    one: !v,
                    two: v,
                    three: !v,
                  });
                }
              }}
              title={"Speciality"}
              show={accordian.two}
              data={allSpecialityTest}
              renderItem={({ item }) => {
                return (
                  <AccordianSubList
                    onPress={() =>
                      navigation.navigate("DetailScreen", {
                        item: { speciality: true, ...item },
                        selectedMedicalConcern,
                        handleSelectCheckbox,
                      })
                    }
                    selected={item?.name === selectedMedicalConcern?.name}
                    title={item.name}
                    onSelectRadio={() =>
                      handleSelectCheckbox(item, "speciality")
                    }
                  />
                );
              }}
            ></AccordianList>
            <AccordianList
              onToggle={(v) => {
                if (v == true) {
                  setAccordian({
                    one: !v,
                    two: !v,
                    three: v,
                  });
                }
              }}
              show={accordian.three}
              title={"Common health concerns"}
              data={allTest}
              renderItem={({ item }) => (
                <AccordianSubList
                  onPress={() =>
                    navigation.navigate("DetailScreen", {
                      item: { speciality: false, ...item },
                      selectedMedicalConcern,
                      handleSelectCheckbox,
                    })
                  }
                  selected={item?.name === selectedMedicalConcern?.name}
                  title={item.name}
                  onSelectRadio={() =>
                    handleSelectCheckbox(item, "medicalConcern")
                  }
                />
              )}
            ></AccordianList>
          </Animated.ScrollView>

          <View style={style.BottomView}>
            <View style={style.BottomViewBox}>
              {isStickyShown && (
                <StickyCard
                  text={"Selected Medical Concern"}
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
                <View style={style.btnWrap}>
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
      <OptinatWebview
        onPressClose={() => {
          setOpenOpinatModal(false);
        }}
        visible={openOpinatModal}
        internal_code={profile?.vasHealthSubscriberId}
      />
    </>
  );
};

export default VirtualDoctorAccess;
