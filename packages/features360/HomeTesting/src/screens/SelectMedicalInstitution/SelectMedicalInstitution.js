import React, { useContext, useEffect, useState, useRef } from "react";
import {
  View,
  ScrollView,
  Text,
  Platform,
  Linking,
  Animated,
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-toast-message";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { AccordianList } from "@metlife-one/accordianlist";
import { HospitalResultCard } from "@metlife-one/hospitalresultcard";
import { InfoCard } from "@metlife-one/infocard";
import { Button } from "@metlife-one/button";
import * as assets from "@metlife-one/assets";
import * as validators from "@metlife-one-nepal/validators";
import { getCurrentPosition } from "@metlife-one-nepal/geolocation";
import { Loader } from "@metlife-one/loader";

import { Context } from "../../options/context";
import { styles } from "./SelectMedicalInstitution.styles";
import { isArray, isEmpty } from "lodash";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
import { useAuth } from "@metlife-apac/react-hooks";

const SelectMedicalInstitution = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const [paddingBottom, setPaddingBottom] = useState(0);
  const { profile, isLoggedIn } = useAuth();
  const actions = useDispatch();
  const scrolling = useRef(new Animated.Value(0)).current;
  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(1);

  const {
    getAllMedicalInstitutionLists,
    getPreviousMedicalInstitutionLists,
    setHomeTestingFormData,
    setMedicalinstitutionInfoCard,
  } = useContext(Context);

  const store = useSelector((state) => {
    return {
      homeTesting: state.homeTesting,
    };
  });
  const medicalTests = store?.homeTesting?.formData?.medicalTestSlug || [];
  const region = store?.homeTesting?.formData?.region || "";
  const insideRingroad = store?.homeTesting?.formData?.insideRingroad || "";
  const isInfoCardShown = store?.homeTesting?.isInfoCardShown;

  const [prevLoading, setPrevLoading] = useState(false);
  const [allLoading, setAllLoading] = useState(false);

  const [accordian, setAccordian] = useState({ one: false, two: true });
  const [isListShown, setIsListShown] = useState(false);

  const [selectedMedicalInstitution, setSelectedMedicalInstitution] = useState(
    {}
  );

  const getMedicalInstitutionList = (v) => {
    let params = {
      tests: medicalTests,
      regions: region,
      insideValley: insideRingroad,
    };
    // if (v) {
    //   params.latitude = 21.65765;
    //   params.longitude = 85.65464;
    // }

    setAllLoading(true);

    getAllMedicalInstitutionLists(params, {
      onSuccess: (_) => {
        setAllLoading(false);
      },
      onFailure: (_) => {
        setAllLoading(false);
      },
    });
    getPreviousMedicalInstitutionLists(params, {
      onSuccess: (_) => {
        setAllLoading(false);
      },
      onFailure: (_) => {
        setAllLoading(false);
      },
    });
  };

  const checkGeoLocation = () => {
    getMedicalInstitutionList();
  };
  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "select medical institution/home medical test/np one",
      previousPage: "enter patient information/home medical test/np one",
      profile: profile,
      formName: "Home Testing Form",
    };
    xdmEdgeSendEvent(data);
    checkGeoLocation();
  }, []);

  const handleMedicalInstitutionSelect = (institution) => {
    Toast.hide();

    if (institution?.name === selectedMedicalInstitution?.name) {
      setSelectedMedicalInstitution({});
    } else {
      setSelectedMedicalInstitution(institution);
    }
  };

  const handleNextButtonPress = () => {
    if (validators.isNotEmptyObject(selectedMedicalInstitution)) {
      const data = {
        eventType: "interactions", //views
        currentPage: "select medical institution/home medical test/np one",
        previousPage: "enter patient information/home medical test/np one",
        profile: profile,
        formName: "Home Testing Form",
        cta: "Next",
        type: "other",
      };
      xdmEdgeSendEvent(data);
      const formData = store?.homeTesting?.formData || {};
      const extraFees = isArray(selectedMedicalInstitution?.extra_charge)
        ? selectedMedicalInstitution?.extra_charge?.reduce((prev, v) => {
            return parseFloat(prev) + parseFloat(v?.amount);
          }, 0)
        : 0;
      setHomeTestingFormData({
        ...formData,
        medicalInstitutionSlug: [selectedMedicalInstitution],
        testFees: parseFloat(selectedMedicalInstitution?.total_cost || 0),
        deliveryFees: parseFloat(
          selectedMedicalInstitution?.delivery_charge || 0
        ),
        extra_charge: selectedMedicalInstitution?.extra_charge,
        extraFees,
        total: parseFloat(
          parseFloat(selectedMedicalInstitution?.delivery_charge) +
            (parseFloat(selectedMedicalInstitution?.total_cost) || 0) +
            (parseFloat(extraFees) || 0)
        ),
      });
      navigation.navigate("SelectDateTime");
    } else {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1: "Please select one hospital.",
      });
    }
  };

  const handleExitPress = () => {
    if (!isLoggedIn) {
      actions({ type: "NUDGE_FLAG_ENABLED", payload: {} });
    }
    navigation.navigate("BottomNavigator", {
      screen: "360Health",
    });
  };

  const handleViewMapPress = async (institution) => {
    if (institution) {
      const coordinates = `${institution?.lat || 0},${institution?.long || 0}`;
      const company = Platform.OS === "ios" ? "apple" : "google";
      const mapUrl = `https://maps.${company}.com/maps?daddr=${coordinates}`;
      await Linking.openURL(mapUrl);
    }
  };

  return (
    <>
      {(prevLoading || allLoading) && <Loader type="Preloader" />}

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
          subTitle="Select medical institution to perform medical test(s)"
          isProgressBar={true}
          initial={3}
          final={6}
          exitHandler={handleExitPress}
        />

        <View
          style={[
            styles.mainContainer,
            { paddingBottom: insets?.bottom || wp(4) },
          ]}
        >
          <Animated.ScrollView
            style={isListShown && { backgroundColor: assets.neutralLightColor }}
            contentContainerStyle={{
              paddingTop: padding + hp(1),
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
            bounces={false}
          >
            {isInfoCardShown && (
              <View style={{ margin: wp(4) }}>
                <InfoCard
                  close
                  onClosePress={() => setMedicalinstitutionInfoCard()}
                >
                  <Text
                    style={[
                      assets?.fontStyles?.secondary,
                      { color: assets?.darkestgray, lineHeight: 19 },
                    ]}
                  >
                    We are showing the list of hospitals that cover all tests
                    selected.
                  </Text>
                </InfoCard>
              </View>
            )}

            {!isEmpty(
              store?.homeTesting?.prevMedicalInstitutionResponse?.data || []
            ) && (
              <AccordianList
                onToggle={(v) => {
                  if (v == true) {
                    const data = {
                      eventType: "interactions", //views
                      currentPage:
                        "select medical institution/home medical test/np one",
                      previousPage:
                        "enter patient information/home medical test/np one",
                      profile: profile,
                      formName: "Home Testing Form",
                      cta: "Previous:Add",
                      type: "other",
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
                        "select medical institution/home medical test/np one",
                      previousPage:
                        "enter patient information/home medical test/np one",
                      profile: profile,
                      formName: "Home Testing Form",
                      cta: "Previous:Minus",
                      type: "other",
                    };
                    xdmEdgeSendEvent(data);
                  }
                }}
                title={"Medical institution(s) selected previously"}
                show={accordian.one}
                data={store?.homeTesting?.prevMedicalInstitutionResponse?.data}
                contentContainerStyle={{
                  paddingBottom: hp(2),
                  backgroundColor: assets.neutralLightColor,
                }}
                renderItem={({ item }) => (
                  <HospitalResultCard
                    deliveryCharge={item?.delivery_charge}
                    price={item?.total_cost}
                    mapEnabled={false}
                    hospitalName={item?.name}
                    location={item?.address}
                    distance={item?.distance}
                    selected={selectedMedicalInstitution?.name === item?.name}
                    onPress={() => handleMedicalInstitutionSelect(item)}
                    onViewMapPress={() => handleViewMapPress(item)}
                  />
                )}
              />
            )}

            <AccordianList
              onToggle={(v) => {
                if (v == true) {
                  const data = {
                    eventType: "interactions", //views
                    currentPage:
                      "select medical institution/home medical test/np one",
                    previousPage:
                      "enter patient information/home medical test/np one",
                    profile: profile,
                    formName: "Home Testing Form",
                    cta: "All:Add",
                    type: "other",
                  };
                  xdmEdgeSendEvent(data);
                  setAccordian({
                    one: !v,
                    two: v,
                  });
                } else {
                  const data = {
                    eventType: "interactions", //views
                    currentPage:
                      "select medical institution/home medical test/np one",
                    previousPage:
                      "enter patient information/home medical test/np one",
                    profile: profile,
                    formName: "Home Testing Form",
                    cta: "All:Minus",
                    type: "other",
                  };
                  xdmEdgeSendEvent(data);
                }
              }}
              show={accordian.two}
              title={"All medical institution"}
              data={
                store?.homeTesting?.allMedicalInstitutionResponse?.data || []
              }
              onShowListChange={(val) => setIsListShown(val)}
              contentContainerStyle={{ paddingBottom: hp(2) }}
              renderItem={({ item }) => (
                <HospitalResultCard
                  deliveryCharge={item?.delivery_charge}
                  price={item?.total_cost}
                  mapEnabled={false}
                  hospitalName={item?.name}
                  location={item?.address}
                  distance={item?.distance}
                  selected={selectedMedicalInstitution?.name === item?.name}
                  onPress={() => handleMedicalInstitutionSelect(item)}
                  onViewMapPress={() => {
                    const data = {
                      eventType: "interactions", //views
                      currentPage:
                        "select medical institution/home medical test/np one",
                      previousPage:
                        "enter patient information/home medical test/np one",
                      profile: profile,
                      formName: "Home Testing Form",
                      cta: "View map",
                      type: "other",
                    };
                    xdmEdgeSendEvent(data);
                    handleViewMapPress(item);
                  }}
                />
              )}
            />
          </Animated.ScrollView>

          <View style={styles.btnWrap}>
            <Button
              testID="subumitBtn"
              accessibilityLabel="subumitBtn"
              text="Next"
              onPress={handleNextButtonPress}
              primary={true}
              whiteReversed={false}
            />
          </View>
        </View>
      </View>
    </>
  );
};

export default SelectMedicalInstitution;
