import React, {
  useState,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useCallback,
} from "react";
import {
  Text,
  View,
  Linking,
  Animated,
  Dimensions,
  Platform,
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-toast-message";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AnimationScrollHeader } from "@metlife-one/animationscrollheader";
import { Button } from "@metlife-one/button";
import { AccordianList } from "@metlife-one/accordianlist";
import { TagBox } from "@metlife-one/tagbox";
import { RegionPopUp } from "@metlife-one/regionpopup";
import { HospitalResultCard } from "@metlife-one/hospitalresultcard";
import { SearchAutoCompleteInput } from "@metlife-one/searchautocompleteinput";
import { getCurrentPosition } from "@metlife-one-nepal/geolocation";
import * as validators from "@metlife-one-nepal/validators";
import { NoData } from "@metlife-one/nodata";
import { Loader } from "@metlife-one/loader";
import * as assets from "@metlife-one/assets";
import { useAuth } from "@metlife-apac/react-hooks";

import { Context } from "../../options/context";
import { myTypes } from "../../options/adaptor";
import styles from "./SelectHospitalStyles";
import { xdmEdgeSendEvent } from "@metlife-one/helper";

const SelectHospital = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const actions = useDispatch();

  const [paddingBottom, setPaddingBottom] = useState(0);

  const scrolling = useRef(new Animated.Value(0)).current;
  const [numOfLines, setNumOfLines] = useState(5);
  const [padding, setPadding] = useState(1);

  const {
    getPreviousSelectedMedicalInstitution,
    getAllSelectedMedicalInstitution,
    setPhysicalDoctorFormData,
    getRegionsByMedicalConcern,
  } = useContext(Context);

  const store = useSelector((state) => {
    return {
      physicalDoctor: state.physicalDoctor,
    };
  });

  const { profile, isLoggedIn } = useAuth();

  const formData = store?.physicalDoctor?.formData || {};
  const medical_concern = formData?.medicalConcern || {};
  // const prevHospital =
  //   store?.physicalDoctor?.prevMedicalOrgResponse?.data || [];

  const [showModal, setShowModal] = useState(false);
  const [allHospitalLoader, setAllHospitalLoader] = useState(false);
  const [prevHospitalLoader, setPrevHospitalLoader] = useState(false);

  const [accordian, setAccordian] = useState({ one: false, two: true });
  const [selectedMedicalInstitution, setSelectedMedicalInstitution] = useState(
    {}
  );
  const [regionList, setRegionList] = useState([]);
  const [locationAccess, setLocationAccess] = useState(false);
  const [regionFilterSelected, setRegionFilterSelected] = useState(false);
  const [search, setSearch] = useState("");
  const [allHospital, setAllHospital] = useState(
    // store?.physicalDoctor?.allMedicalOrgResponse?.data || []
    []
  );
  const [filteredHospital, setFilteredHospital] = useState([]);
  const [searchedHospital, setSearchedHospital] = useState([]);
  const [prevHospital, setPrevHospital] = useState([]);
  const [show2, setShow2] = useState(false);

  useEffect(() => {
    setAllHospital(store?.physicalDoctor?.allMedicalOrgResponse?.data || []);
  }, [store?.physicalDoctor?.allMedicalOrgResponse]);

  useEffect(() => {
    setFilteredHospital(allHospital);
  }, [allHospital]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      //Only filter when user stops typing for 500ms
      // setRegionFilterSelected(false);
      setSelectedMedicalInstitution({});

      setSearchedHospital(
        filteredHospital.filter((v) => {
          const searchText = v?.name
            ?.toLowerCase()
            ?.replace(/[.*+?^${}()|[\]\\]/g, "")
            ?.search(search?.toLowerCase()?.replace(/[.*+?^${}()|[\]\\]/g, ""));
          if (searchText < 0) {
            return false;
          } else {
            return true;
          }
        })
      );
    }, 800);

    return () => clearTimeout(delayDebounceFn);
  }, [search, filteredHospital]);

  const getPreviousMedicalInstitutions = (v) => {
    if (profile?.userName && profile.userName !== "") {
      setPrevHospitalLoader(true);
      let params = {
        medical_concern,
      };

      if (v) {
        params.latitude = v?.coords?.latitude || 21.65765;
        params.longitude = v?.coords?.longitude || 85.65464;
      }

      getPreviousSelectedMedicalInstitution(params, {
        onSuccess: (res) => {
          setPrevHospitalLoader(false);
          setPrevHospital(res?.data?.data || []);
        },
        onFailure: (_) => {
          setPrevHospitalLoader(false);
        },
      });
    }
  };

  const getAllMedicalInstitutions = (v) => {
    setAllHospitalLoader(true);
    let params = {
      medical_concern,
    };

    if (v) {
      params.latitude = v?.coords?.latitude || 21.65765;
      params.longitude = v?.coords?.longitude || 85.65464;
    }

    getAllSelectedMedicalInstitution(params, {
      types: myTypes.GET_ALL_MEDICAL_INSTITUTION_LIST_WITH_LOCATION,
      onSuccess: (res) => {
        setAllHospitalLoader(false);
        setFilteredHospital(res?.data?.data || []);
      },
      onFailure: (_) => {
        setAllHospitalLoader(false);
        setFilteredHospital([]);
      },
    });
  };

  const checkGeoLocation = () => {
    getCurrentPosition(
      (v) => {
        setLocationAccess(true);
        setRegionFilterSelected(true);
        getPreviousMedicalInstitutions(v);
        getAllMedicalInstitutions(v);
      },
      () => {
        setLocationAccess(false);
        setRegionFilterSelected(false);
        getPreviousMedicalInstitutions();
        getAllMedicalInstitutions();
      }
    );
  };

  useEffect(() => {
    const data = {
      eventType: "views", //views
      currentPage: "select a hospital/visit a doctor/np one",
      previousPage: "select medical concern or specialty/visit a doctor/np one",
      profile: profile,
      // formName: "Vist a doctor form",
    };
    xdmEdgeSendEvent(data);
    setAllHospitalLoader(true);

    getAllSelectedMedicalInstitution(
      { medical_concern },
      {
        onSuccess: (_) => {
          setAllHospitalLoader(false);
        },
        onFailure: (_) => {
          setAllHospitalLoader(false);
        },
      }
    );

    getRegionsByMedicalConcern(
      { medical_concern },
      {
        onSuccess: (res) => {
          setRegionList(res?.data?.data || []);
        },
        onFailure: (err) => {},
      }
    );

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
        currentPage: "select a hospital/visit a doctor/np one",
        previousPage:
          "select medical concern or specialty/visit a doctor/np one",
        profile: profile,
        // formName: "Vist a doctor form",
        cta: "Next",
        type: "other",
      };
      xdmEdgeSendEvent(data);

      setPhysicalDoctorFormData({
        ...formData,
        medicalInstitution: selectedMedicalInstitution,
      });
      navigation.navigate("SelectDoctor");
    } else {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1: "Please select one hospital.",
      });
    }
  };

  const handleViewMapPress = async (institution) => {
    if (institution) {
      const coordinates = `${institution?.location?.latitude || 0},${
        institution?.location?.longitude || 0
      }`;
      const company = Platform.OS === "ios" ? "apple" : "google";
      const mapUrl = `https://maps.${company}.com/maps?daddr=${coordinates}`;
      await Linking.openURL(mapUrl);
    } else {
      return;
    }
  };

  const handleRegionChange = (region) => {
    setSearch("");
    setShowModal(false);
    setSelectedMedicalInstitution({});

    if (region === true) {
      //region = true means currentLocation
      checkGeoLocation();
    } else if (region === false) {
      //region = false means allregion
      setRegionFilterSelected(false);
      setFilteredHospital(allHospital);
    } else {
      setRegionFilterSelected(region);
      setFilteredHospital(
        allHospital.filter((hosp) => hosp?.city === region?.name)
      );
    }
  };

  const handleTagBoxClose = () => {
    setRegionFilterSelected(false);
    setFilteredHospital(allHospital);
    setSearch("");
  };

  const handleSearchListCardPress = (hospital) => {
    setFilteredHospital(allHospital);
    setRegionFilterSelected(false);
    setSearch(hospital?.name || "");
    setSelectedMedicalInstitution({});
  };

  const HeaderComponent = useMemo(
    () => (
      <View>
        <View style={styles.headerStyle}>
          <SearchAutoCompleteInput
            data={allHospital}
            title={"Search by Medical Institution"}
            modalTitle={""}
            setSearch={(v) => {
              setSearch(v);
            }}
            setSModal={(v) => {
              if (v) {
                const data = {
                  eventType: "views", //views
                  currentPage:
                    "search by medical institution/select a hospital/visit a doctor/np one",
                  previousPage: "select a hospital/visit a doctor/np one",
                  profile: profile,
                  // formName: "Vist a doctor form",
                };
                xdmEdgeSendEvent(data);
              }
            }}
            search={search}
            placeHolder={"Search by Medical Institution"}
            onPressFilter={() => {
              setShowModal(true);

              const data = {
                eventType: "views", //views
                currentPage:
                  "filter by location/select a hospital/visit a doctor/np one",
                previousPage: "select a hospital/visit a doctor/np one",
                profile: profile,
                // formName: "Vist a doctor form",
              };
              xdmEdgeSendEvent(data);
            }}
            onPressModalSearchListCard={handleSearchListCardPress}
          />

          {regionFilterSelected !== false && (
            <TagBox
              text={
                regionFilterSelected === true
                  ? "Current Location"
                  : regionFilterSelected === false
                  ? "All Regions"
                  : regionFilterSelected.name
              }
              onPress={handleTagBoxClose}
            />
          )}
        </View>

        <View style={styles.container1}>
          <Text style={styles.styleTxt}>
            {regionFilterSelected === false && search == "" ? "All" : "Results"}{" "}
            (
            {search !== ""
              ? searchedHospital?.length || 0
              : filteredHospital?.length || 0}
            )
          </Text>

          <View style={styles.border} />
        </View>
      </View>
    ),
    [search, regionFilterSelected, store]
  );

  const EmptyComponent = useCallback(
    () => (
      <View style={{}}>
        <NoData />
      </View>
    ),
    []
  );

  const handleExitPress = () => {
    if (!isLoggedIn) {
      setTimeout(() => {
        actions({ type: "NUDGE_FLAG_ENABLED", payload: {} });
      }, 500);
    }
    navigation.navigate("BottomNavigator", { screen: "360Health" });
  };

  return (
    <>
      {(allHospitalLoader || prevHospitalLoader) && <Loader type="Preloader" />}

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
          subTitle="Select a hospital"
          isProgressBar={true}
          initial={2}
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
          <Animated.ScrollView
            // onContentSizeChange={handleContentSizeChange}
            // ref={scrollViewRef}
            // onLayout={handleScrollViewLayout}
            keyboardShouldPersistTaps={"handled"}
            style={
              show2 && {
                backgroundColor: assets.neutralLightColor,
              }
            }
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
                    setPaddingBottom(Platform.OS === "android" ? 110 : 45);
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
            {Array.isArray(prevHospital) && prevHospital?.length > 0 && (
              <AccordianList
                onToggle={(v) => {
                  if (v == true) {
                    const data = {
                      eventType: "interactions", //views
                      currentPage: "select a hospital/visit a doctor/np one",
                      previousPage:
                        "select medical concern or specialty/visit a doctor/np one",
                      profile: profile,
                      // formName: "Vist a doctor form",
                      cta: "Add",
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
                      currentPage: "select a hospital/visit a doctor/np one",
                      previousPage:
                        "select medical concern or specialty/visit a doctor/np one",
                      profile: profile,
                      // formName: "Vist a doctor form",
                      cta: "Minus",
                      type: "other",
                    };
                    xdmEdgeSendEvent(data);
                  }
                }}
                title={"Hospital(s) selected previously"}
                show={accordian.one}
                data={prevHospital}
                contentContainerStyle={{ paddingBottom: hp(2) }}
                renderItem={({ item }) => (
                  <HospitalResultCard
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
                    currentPage: "select a hospital/visit a doctor/np one",
                    previousPage:
                      "select medical concern or specialty/visit a doctor/np one",
                    profile: profile,
                    // formName: "Vist a doctor form",
                    cta: "Add",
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
                    currentPage: "select a hospital/visit a doctor/np one",
                    previousPage:
                      "select medical concern or specialty/visit a doctor/np one",
                    profile: profile,
                    // formName: "Vist a doctor form",
                    cta: "Minus",
                    type: "other",
                  };
                  xdmEdgeSendEvent(data);
                }
              }}
              title={"All hospitals"}
              show={accordian.two}
              ListHeaderComponent={HeaderComponent}
              data={search !== "" ? searchedHospital : filteredHospital}
              onShowListChange={(val) => setShow2(val)}
              contentContainerStyle={{ paddingBottom: hp(2) }}
              renderItem={({ item }) => (
                <HospitalResultCard
                  hospitalName={item?.name}
                  location={item?.address}
                  distance={item?.distance}
                  selected={selectedMedicalInstitution?.name === item?.name}
                  onPress={() => handleMedicalInstitutionSelect(item)}
                  onViewMapPress={() => {
                    const data = {
                      eventType: "interactions", //views
                      currentPage: "select a hospital/visit a doctor/np one",
                      previousPage:
                        "select medical concern or specialty/visit a doctor/np one",
                      profile: profile,
                      // formName: "Vist a doctor form",
                      cta: "View map",
                      type: "other",
                    };
                    xdmEdgeSendEvent(data);
                    handleViewMapPress(item);
                  }}
                />
              )}
              ListEmptyComponent={EmptyComponent}
            />
          </Animated.ScrollView>

          <View
            style={{
              paddingHorizontal: wp(4),
              paddingTop: wp(4),
              justifyContent: "flex-end",
            }}
          >
            <Button
              testId="subumitBtn"
              accessibilityLabel="subumitBtn"
              text="Next"
              onPress={handleNextButtonPress}
              primary={true}
              whiteReversed={false}
            />
          </View>
        </View>

        <RegionPopUp
          locationAccess={locationAccess}
          selected={regionFilterSelected}
          modalTitle="Filter by Location"
          showModal={showModal}
          data={regionList}
          clickHandler={() => setShowModal(false)}
          onChangeRegion={handleRegionChange}
        />
      </View>
    </>
  );
};

export default SelectHospital;
