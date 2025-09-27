import React, { useState, useEffect, useContext, useRef } from "react";
import { View, ScrollView, Animated } from "react-native";
import Toast from "react-native-toast-message";
import { useDispatch, useSelector } from "react-redux";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { isArray, isEmpty } from "lodash";
import DropShadow from "react-native-drop-shadow";

import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { AccordianList } from "@metlife-one/accordianlist";
import { AccordianSubList } from "@metlife-one/accordiansublist";
import { Button } from "@metlife-one/button";

import { Loader } from "@metlife-one/loader";
import { useAuth } from "@metlife-apac/react-hooks";

import { Context } from "../../options/context";
import style from "./HomeTesting.styles";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
import { opinatDecode } from "@metlife-one/healthypushreminder/src/screens/HealthyPushReminderList/opinat";
import OptinatWebview from "@metlife-one/opinatwebview";
const HomeTesting = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const actions = useDispatch();
  const scrolling = useRef(new Animated.Value(0)).current;
  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(1);
  const [openOpinatModal, setOpenOpinatModal] = useState(false);
  const [isScrollViewEnabled, setIsScrollViewEnabled] = useState(false);

  const store = useSelector((state) => {
    return { homeTesting: state.homeTesting };
  });
  const { setHomeTestingFormData, getAllPreviousTestLists } =
    useContext(Context);

  const [previousTest, setPreviousTest] = useState(
    store?.homeTesting?.prevTestResponse?.data
  );
  const [allTest, setAllTest] = useState(store?.homeTesting?.response?.data);
  const { profile, isLoggedIn } = useAuth();

  const [accordian, setAccordian] = useState({ one: false, two: true });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "select medical test/home medical test/np one",
      previousPage: "home/home medical test/np one",
      profile: profile,
      // formName: "Home Testing Form",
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

  useEffect(() => {
    const prevtest = isArray(store?.homeTesting?.prevTestResponse?.data)
      ? store?.homeTesting?.prevTestResponse?.data
      : [];
    const newPrevTest = prevtest.map((test) => {
      return { ...test, selected: false };
    });

    const alltest = isArray(store?.homeTesting?.response?.data)
      ? store?.homeTesting?.response?.data
      : [];
    const newAllTest = alltest.map((test) => {
      return { ...test, selected: false };
    });

    setPreviousTest(newPrevTest);
    setAllTest(newAllTest);
  }, [store?.homeTesting?.prevTestResponse, store?.homeTesting?.response]);

  const handleExitPress = () => {
    const data = {
      eventType: "interactions", //views
      currentPage: "select medical test/home medical test/np one",
      previousPage: "home/home medical test/np one",
      profile: profile,
      // formName: "Home Testing Form",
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

  const handleSelectCheckbox = (test) => {
    Toast.hide();
    setAllTest((prevAllTest) =>
      prevAllTest?.map((item) => {
        if (item?.name === test?.name) {
          return { ...item, selected: !item?.selected };
        } else {
          return { ...item };
        }
      })
    );

    setPreviousTest((prevPrevioustest) =>
      prevPrevioustest?.map((item) => {
        if (item?.name === test?.name) {
          return { ...item, selected: !item?.selected };
        } else {
          return { ...item };
        }
      })
    );
  };

  const backHandler = () => {
    const navigate = () => {
      if (navigation.canGoBack()) {
        navigation.goBack();
        return;
      }
      navigation.navigate("BottomNavigator", {
        screen: "Home",
      });
    };
    if (isLoggedIn) {
      opinatDecode(
        profile?.vasHealthSubscriberId,
        () => {
          setOpenOpinatModal(true);
        },
        () => {
          navigate();
        }
      );
      return;
    }

    if (!isLoggedIn) {
      actions({ type: "NUDGE_FLAG_ENABLED", payload: {} });
    }
    navigate();
  };

  const handleNextPress = () => {
    const data = {
      eventType: "interactions", //views
      currentPage: "select medical test/home medical test/np one",
      previousPage: "home/home medical test/np one",
      profile: profile,
      // formName: "Home Testing Form",
      cta: "Next",
      type: "other",
    };
    xdmEdgeSendEvent(data);
    const combinedTest = [...previousTest, ...allTest];
    const medicalTestSlug = combinedTest.filter((obj, index) => {
      return (
        index === combinedTest.findIndex((o) => obj?.slug === o?.slug) &&
        obj?.selected === true
      );
    });
    // .map((tst) => tst?.slug);
    if (medicalTestSlug?.length > 0) {
      const formData = store?.homeTesting?.formData || {};
      setHomeTestingFormData({ ...formData, medicalTestSlug });
      navigation.navigate("PatientInformation");
    } else {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1: "Please select medical test(s).",
      });
    }
  };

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
          backHandler={backHandler}
          headerType="medium"
          subTitle="Select medical test(s)"
          isProgressBar={true}
          initial={1}
          final={6}
          exitHandler={handleExitPress}
        />

        <View
          style={[
            style.container,
            {
              paddingBottom: insets?.bottom || wp(4),
            },
          ]}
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
                        "select medical test/home medical test/np one",
                      previousPage: "home/home medical test/np one",
                      profile: profile,
                      // formName: "Home Testing Form",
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
                        "select medical test/home medical test/np one",
                      previousPage: "home/home medical test/np one",
                      profile: profile,
                      // formName: "Home Testing Form",
                      cta: "Previous:Minus",
                      type: "other", //<other/download/exit>
                    };
                    xdmEdgeSendEvent(data);
                  }
                }}
                title={"Medical test(s) done previously"}
                show={accordian.one}
                data={previousTest}
                renderItem={({ item }) => {
                  return (
                    <AccordianSubList
                      onPress={() =>
                        navigation.navigate("DetailScreen", {
                          item,
                          handleSelectCheckbox,
                        })
                      }
                      selected={item?.selected}
                      title={item.name}
                      onSelectCheckbox={() => handleSelectCheckbox(item)}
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
                    currentPage: "select medical test/home medical test/np one",
                    previousPage: "home/home medical test/np one",
                    profile: profile,
                    // formName: "Home Testing Form",
                    cta: "All:Add",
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
                    currentPage: "select medical test/home medical test/np one",
                    previousPage: "home/home medical test/np one",
                    profile: profile,
                    // formName: "Home Testing Form",
                    cta: "All:Minus",
                    type: "other", //<other/download/exit>
                  };
                  xdmEdgeSendEvent(data);
                }
              }}
              show={accordian.two}
              title={"All medical tests"}
              data={allTest}
              renderItem={({ item }) => (
                <AccordianSubList
                  onPress={() =>
                    navigation.navigate("DetailScreen", {
                      item,
                      handleSelectCheckbox,
                    })
                  }
                  selected={item?.selected}
                  title={item.name}
                  onSelectCheckbox={() => handleSelectCheckbox(item)}
                />
              )}
            ></AccordianList>
          </Animated.ScrollView>
          <DropShadow
            style={{
              shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: -5,
              },
              shadowOpacity: isScrollViewEnabled ? 0.1 : 0,
              shadowRadius: 5,
            }}
          >
            <View style={style.btnWrap}>
              <Button
                testID="subumitBtn"
                accessibilityLabel="subumitBtn"
                text="Next"
                onPress={handleNextPress}
                primary={true}
                whiteReversed={false}
              />
            </View>
          </DropShadow>
        </View>
      </View>
      <OptinatWebview
        onPressClose={() => {
          setOpenOpinatModal(false);
          navigation.goBack();
        }}
        visible={openOpinatModal}
        internal_code={profile?.vasHealthSubscriberId}
      />
    </>
  );
};

export default HomeTesting;
