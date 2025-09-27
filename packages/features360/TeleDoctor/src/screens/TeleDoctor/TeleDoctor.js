import React, { useState, useEffect, useContext, useRef } from "react";
import { View, ScrollView, Animated } from "react-native";
import Toast from "react-native-toast-message";
import * as validators from "@metlife-one-nepal/validators";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import DropShadow from "react-native-drop-shadow";
import { useDispatch, useSelector } from "react-redux";

import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { AccordianList } from "@metlife-one/accordianlist";
import { AccordianSubList } from "@metlife-one/accordiansublist";
import { Button } from "@metlife-one/button";
import { StickyCard } from "@metlife-one/stickycard";
import { Loader } from "@metlife-one/loader";
import { useAuth } from "@metlife-apac/react-hooks";
import { endTime, startTime } from "@metlife-one/adobeanalytics/src/analytics";
import { trackState } from "@metlife-one/adobeanalytics/src";
import OpinatWebview from "@metlife-one/opinatwebview";
import style from "./TeleDoctor.styles";
import { isArray, isEmpty } from "lodash";
import { Context } from "../../options/context";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
import { opinatDecode } from "@metlife-one/healthypushreminder/src/screens/HealthyPushReminderList/opinat";

const TeleDoctor = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const actions = useDispatch();
  const scrolling = useRef(new Animated.Value(0)).current;
  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(1);
  const [openOpinatModal, setOpenOpinatModal] = useState(false);
  const [isScrollViewEnabled, setIsScrollViewEnabled] = useState(false);

  const store = useSelector((state) => {
    return { teleDoctor: state.teleDoctor };
  });
  const { setTeleDoctorFormData, getAllPreviousTestLists } =
    useContext(Context);

  const [previousTest, setPreviousTest] = useState(
    store?.teleDoctor?.prevTestResponse?.data
  );
  const [allTest, setAllTest] = useState(store?.teleDoctor?.response?.data);
  const [accordian, setAccordian] = useState({ one: false, two: true });

  const { profile, isLoggedIn } = useAuth();

  const [selectedMedicalConcern, setSelectedMedicalConcern] = useState({});

  const [isStickyShown, setIsStickyShown] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "select your medical concern/tele doc/np one",
      previousPage: "home/tele doc/np one",
      profile: profile,
      formName: "Tele Doctor Form",
    };
    xdmEdgeSendEvent(data);
    if (profile?.userName && profile?.userName !== "") {
      setLoading(true);

      getAllPreviousTestLists(
        {},
        {
          onSuccess: (res) => {
            setLoading(false);
            // setSpecialities(res?.data?.data || []);
          },
          onFailure: (err) => {
            setLoading(false);
          },
        }
      );
    }
  }, []);

  const handleSelectCheckbox = (medical) => {
    Toast.hide();

    if (selectedMedicalConcern?.slug === medical?.slug) {
      setIsStickyShown(false);
      setSelectedMedicalConcern({});
    } else {
      setIsStickyShown(true);
      setSelectedMedicalConcern(medical);
    }
  };

  const handleNextPress = () => {
    if (validators.isNotEmptyObject(selectedMedicalConcern)) {
      const formData = store?.teleDoctor?.formData || {};
      setTeleDoctorFormData({
        ...formData,
        medicalConcern: selectedMedicalConcern,
      });
      const data = {
        eventType: "interactions", //views
        currentPage: "select your medical concern/tele doc/np one",
        previousPage: "home/tele doc/np one",
        profile: profile,
        formName: "Tele Doctor Form",
        type: "other", //<other/download/exit>
        cta: "Next",
      };
      xdmEdgeSendEvent(data);
      navigation.navigate("SelectDoctor");
    } else {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1: "Please select your medical concern.",
      });
    }
  };

  useEffect(() => {
    const prevtest = isArray(store?.teleDoctor?.prevTestResponse?.data)
      ? store?.teleDoctor?.prevTestResponse?.data
      : [];
    const newPrevTest = prevtest.map((test) => {
      return { ...test, selected: false };
    });

    const alltest = isArray(store?.teleDoctor?.response?.data)
      ? store?.teleDoctor?.response?.data
      : [];
    const newAllTest = alltest.map((test) => {
      return { ...test, selected: false };
    });

    setPreviousTest(newPrevTest);
    setAllTest(newAllTest);
  }, [store?.teleDoctor?.prevTestResponse, store?.teleDoctor?.response]);

  const handleExitPress = () => {
    endTime();
    if (isLoggedIn) {
      opinatDecode(
        profile?.vasHealthSubscriberId,
        () => {
          setOpenOpinatModal(true);
        },
        () => {
          navigation.navigate("BottomNavigator", {
            screen: "360Health",
          });
        }
      );
      return;
    }
    navigation.navigate("BottomNavigator", {
      screen: "360Health",
    });
  };

  return (
    <>
      {loading && <Loader type="Preloader" />}

      <View style={style.container}>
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
              opinatDecode(
                profile?.vasHealthSubscriberId,
                () => {
                  setOpenOpinatModal(true);
                },
                () => {
                  navigation.navigate("BottomNavigator", {
                    screen: "360Health",
                  });
                }
              );
              return;
            }
            navigation.navigate("BottomNavigator", {
              screen: "360Health",
            });
          }}
          headerType="medium"
          subTitle="Select your medical concern"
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
                    const data = {
                      eventType: "interactions", //views
                      currentPage:
                        "select your medical concern/tele doc/np one",
                      previousPage: "home/tele doc/np one",
                      profile: profile,
                      formName: "Tele Doctor Form",
                      cta: "Previous:Add",
                      type: "other", //<other/download/exit>
                    };
                    xdmEdgeSendEvent(data);
                    setAccordian({
                      one: v,
                      two: !v,
                    });
                  } else {
                    const data = {
                      eventType: "interactions", //views
                      currentPage:
                        "select your medical concern/tele doc/np one",
                      previousPage: "home/tele doc/np one",
                      profile: profile,
                      formName: "Tele Doctor Form",
                      cta: "Previous:Minus",
                      type: "other", //<other/download/exit>
                    };
                    xdmEdgeSendEvent(data);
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
                          item,
                          selectedMedicalConcern,
                          handleSelectCheckbox,
                        })
                      }
                      selected={item?.name === selectedMedicalConcern?.name}
                      title={item.name}
                      onSelectRadio={() => handleSelectCheckbox(item)}
                    />
                  );
                }}
              ></AccordianList>
            )}

            <AccordianList
              onToggle={(v) => {
                if (v == true) {
                  const data = {
                    eventType: "interactions", //views
                    currentPage: "select your medical concern/tele doc/np one",
                    previousPage: "home/tele doc/np one",
                    profile: profile,
                    formName: "Tele Doctor Form",
                    cta: "Common:Add",
                    type: "other", //<other/download/exit>
                  };
                  xdmEdgeSendEvent(data);
                  setAccordian({
                    one: !v,
                    two: v,
                  });
                } else {
                  const data = {
                    eventType: "interactions", //views
                    currentPage: "select your medical concern/tele doc/np one",
                    previousPage: "home/tele doc/np one",
                    profile: profile,
                    formName: "Tele Doctor Form",
                    cta: "Common:Minus",
                    type: "other", //<other/download/exit>
                  };
                  xdmEdgeSendEvent(data);
                }
              }}
              show={accordian.two}
              title={"Common medical concerns"}
              data={allTest}
              renderItem={({ item }) => (
                <AccordianSubList
                  onPress={() =>
                    navigation.navigate("DetailScreen", {
                      item,
                      selectedMedicalConcern,
                      handleSelectCheckbox,
                    })
                  }
                  selected={item?.name === selectedMedicalConcern?.name}
                  title={item.name}
                  onSelectRadio={() => handleSelectCheckbox(item)}
                />
              )}
            ></AccordianList>
          </Animated.ScrollView>

          <View style={style.BottomView}>
            <View style={style.BottomViewBox}>
              {isStickyShown && (
                <StickyCard
                  text="Selected Medical Concern"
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
      <OpinatWebview
        onPressClose={() => {
          setOpenOpinatModal(false);
          navigation.navigate("360Health");
        }}
        visible={openOpinatModal}
        internal_code={profile?.vasHealthSubscriberId}
      />
    </>
  );
};

export default TeleDoctor;
