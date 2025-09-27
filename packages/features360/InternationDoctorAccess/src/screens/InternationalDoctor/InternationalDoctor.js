import React, { useState, useEffect, useContext, useRef } from "react";
import { View, Animated } from "react-native";
import Toast from "react-native-toast-message";
import { useDispatch, useSelector } from "react-redux";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import DropShadow from "react-native-drop-shadow";

import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { AccordianSubList } from "@metlife-one/accordiansublist";
import { Button } from "@metlife-one/button";
import * as validators from "@metlife-one-nepal/validators";
import { StickyCard } from "@metlife-one/stickycard";
import { Loader } from "@metlife-one/loader";
import { NoData } from "@metlife-one/nodata";
import OpinatWebview from "@metlife-one/opinatwebview";
import { Context } from "../../options/context";
import style from "./InternationalDoctor.styles";
import { useAuth } from "@metlife-apac/react-hooks";
import { opinatDecode } from "@metlife-one/healthypushreminder/src/screens/HealthyPushReminderList/opinat";

const InternationalDoctor = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const [isScrollViewEnabled, setIsScrollViewEnabled] = useState(false);

  const scrolling = useRef(new Animated.Value(0)).current;

  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(1);
  const [isStickyShown, setIsStickyShown] = useState(false);
  const [selectedSpeciality, setSelectedSpeciality] = useState({});
  const [specialities, setSpecialities] = useState([]);
  const [openOpinatModal, setOpenOpinatModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const auth = useAuth();
  const actions = useDispatch();
  const store = useSelector((state) => {
    return { internationalDoctor: state?.internationalDoctor };
  });

  const formData = store?.internationalDoctor?.formData || {};

  const { getAllSpeciality, setInternationalDoctorFormData } =
    useContext(Context);

  useEffect(() => {
    setLoading(true);

    getAllSpeciality(
      {},
      {
        onSuccess: (res) => {
          setLoading(false);
          setSpecialities(res?.data?.data || []);
        },
        onFailure: (err) => {
          setLoading(false);
        },
      }
    );
  }, []);

  const handleExitPress = () => {
    if (auth?.isLoggedIn) {
      opinatDecode(
        auth?.profile?.vasHealthSubscriberId,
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

  const handleSelectCheckbox = (speciality) => {
    Toast.hide();

    const newSelectedSpeciality = { ...speciality };

    if (selectedSpeciality?.slug === speciality?.slug) {
      setIsStickyShown(false);
      setSelectedSpeciality({});
    } else {
      setIsStickyShown(true);
      setSelectedSpeciality(newSelectedSpeciality);
    }
  };

  const handleNextPress = () => {
    if (validators.isNotEmptyObject(selectedSpeciality)) {
      setInternationalDoctorFormData({
        ...formData,
        medicalConcern: selectedSpeciality,
      });

      navigation.navigate("SelectInternationalDoctor");
    } else {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1: "Please select your medical concern.",
      });
    }
  };

  return (
    <>
      {loading && <Loader type="Preloader" />}

      <View style={style.container}>
        <View
          style={{
            flex: 1,
            paddingBottom: insets?.bottom || wp(4),
          }}
        >
          <View style={{ flex: 1 }}>
            {Array.isArray(specialities) && specialities.length > 0 ? (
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
                {specialities?.map((item, index) => {
                  return (
                    <AccordianSubList
                      key={index}
                      onPress={() =>
                        navigation.navigate("DetailScreen", {
                          item,
                          selectedSpeciality,
                          handleSelectCheckbox,
                        })
                      }
                      selected={item?.name === selectedSpeciality?.name}
                      title={item?.name}
                      onSelectRadio={() => handleSelectCheckbox(item)}
                    />
                  );
                })}
              </Animated.ScrollView>
            ) : (
              !loading && <NoData />
            )}
          </View>

          <AnimationScrollHeader
            handleImageHeight={(i) => {
              setPadding(i);
            }}
            scrolling={scrolling}
            numberOfLines={numOfLines}
            showBackBtn={true}
            showCloseBtn={true}
            backHandler={() => {
              if (auth?.isLoggedIn) {
                opinatDecode(
                  auth?.profile?.vasHealthSubscriberId,
                  () => {
                    setOpenOpinatModal(true);
                  },
                  () => {
                    navigation.navigate("360Health");
                  }
                );
                return;
              }
              navigation.navigate("360Health");
            }}
            headerType="medium"
            subTitle="Select your medical concern"
            isProgressBar={true}
            initial={1}
            final={6}
            exitHandler={handleExitPress}
          />

          <View style={style.BottomView}>
            <View style={style.BottomViewBox}>
              {isStickyShown && (
                <StickyCard
                  text={"Selected Medical Concern"}
                  value={selectedSpeciality?.name}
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
        internal_code={auth?.profile?.vasHealthSubscriberId}
      />
    </>
  );
};

export default InternationalDoctor;
