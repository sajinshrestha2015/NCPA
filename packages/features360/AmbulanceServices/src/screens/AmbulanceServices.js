import React, { useState, useContext, useEffect } from "react";
import {
  View,
  TouchableOpacity,
  Image,
  StatusBar,
  ScrollView,
  FlatList,
  Text,
  RefreshControl,
} from "react-native";
import { NoData } from "@metlife-one/nodata";

import { CustomHeader } from "@metlife-one/customheader";
import { TagBox } from "@metlife-one/tagbox";
import { FontedText } from "@metlife-one/fontedtext";
import { getCurrentPosition } from "@metlife-one-nepal/geolocation";
import { COLORS } from "@metlife-one/colors";
import { RegionPopUp } from "@metlife-one/regionpopup";
import { SearchListModal } from "@metlife-one/searchlistmodal";
import { AmbulanceResultCard } from "@metlife-one/ambulanceresultcard";
import { useSelector, useDispatch } from "react-redux";
import style from "./AmbulanceServices.styles";
import { Context } from "../options/context";
import { SearchAutoCompleteInput } from "@metlife-one/searchautocompleteinput";
import { myTypes } from "../options/adaptor";
import * as Dashboard from "@metlife-one/dashboard";
import { useAuth } from "@metlife-apac/react-hooks";

import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import { isEmpty } from "lodash";

const AmbulanceServices = ({ navigation }) => {
  const { profile, isLoggedIn } = useAuth();

  const store = useSelector((state) => {
    return {
      ambulanceServices: state.ambulanceServices,
      dashboard: state.dashboard,
      dataVersion: state.dataVersion,
    };
  });
  const [loading, setLoading] = useState(false);
  const [isNetworkIssue, setIsNetworkIssue] = useState(false);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [searchModal, setSearchModal] = useState(false);
  const [locationAccess, setLocationAccess] = useState(false);
  const [regionFilterSelected, setRegionFilterSelected] = useState(false);
  const [data, setData] = useState(store?.ambulanceServices?.response?.data);
  const { getAmbulanceLists } = useContext(Context);
  const { getRegionLists } = useContext(Dashboard.Context);

  const [focused, setFocused] = useState(false);

  const getAmbulanceWithLocation = () => {
    getCurrentPosition(
      (v) => {
        setLocationAccess(true);
        getAmbulanceList(v.coords);
      },
      () => {
        setLocationAccess(false);
        getAmbulanceList();
      }
    );
  };

  const getAmbulanceList = (location = null, cb = (data) => {}) => {
    if (location) {
      setLoading(true);
      getAmbulanceLists(location, {
        types: myTypes.GET_AMBULANCE_LIST_WITH_LOCATION,
        onSuccess: (res) => {
          setLoading(false); //TODO-kienwah how to test this api return states
          setData(res?.data?.data);
          setRegionFilterSelected(true);
          cb(res?.data?.data);
        },
        onFailure: (res) => {
          if (res?.message == "Network Error") {
            setIsNetworkIssue(true);
          }
          setLoading(false);
        },
        navigateTo: null,
      });
    } else {
      if (
        parseInt(store.ambulanceServices?.response?.metadata?.last_updated) <
        parseInt(
          store?.dataVersion?.response?.data?.features["360Health"].ambulance
            ?.version
        )
      ) {
        getAmbulanceLists(
          {},
          {
            types: myTypes.GET_AMBULANCE_LIST,
            onSuccess: (res) => {
              setLoading(false); //TODO-kienwah how to test this api return states
              // setData(res?.data?.data); set in callback as default
              cb(res?.data?.data);
            },
            onFailure: (res) => {
              if (res?.message == "Network Error") {
                setIsNetworkIssue(true);
              }
              setLoading(false);
            },
            navigateTo: null,
          }
        );
      } else {
        cb(store?.ambulanceServices?.response?.data);
      }
    }
  };

  const onPressAllRegion = (
    cb = (data) => {
      setData(data);
      setRegionFilterSelected(false);
    }
  ) => {
    setShowModal(false);

    setTimeout(() => {
      getAmbulanceList(null, cb);
    }, 500);
  };

  const handleRetryPress = () => {
    setIsNetworkIssue(false);
    loadData();
    getAmbulanceWithLocation();
  };

  useEffect(() => {
    getAmbulanceWithLocation();
    // StatusBar.setHidden(true);
  }, []);

  const loadData = () => {
    if (
      parseInt(store.dashboard?.response?.metadata?.last_updated) <
      parseInt(
        store?.dataVersion?.response?.data?.features["360Health"].city?.version
      )
    ) {
      //20221211 refers to data from version API
      getRegionLists({});
    }
  };
  const [data1, setData1] = useState(data);
  useEffect(() => {
    setData1(data);
  }, [data]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      //Only filter when user stops typing for 500ms
      setData1(
        data.filter((v) => {
          if (
            v?.name
              .replace(/[.*+?^${}()|[\]\\]/g, "")
              .toLowerCase()
              ?.search(
                search.replace(/[.*+?^${}()|[\]\\]/g, "").toLowerCase()
              ) < 0
          ) {
            return false;
          } else {
            return true;
          }
        })
      );
    }, 800);

    return () => clearTimeout(delayDebounceFn);
  }, [search]);
  const actions = useDispatch();
  return (
    <>
      <View style={style.container}>
        <CustomHeader
          showCloseBtn={true}
          showBackBtn={true}
          backHandler={() => {
            if (!isLoggedIn) {
              actions({ type: "NUDGE_FLAG_ENABLED", payload: {} });
            }
            // actions({ type: "NUDGE_FLAG_DISABLED", payload: {} });
            navigation.goBack(null);
          }}
          headerType="medium"
          subTitle="Select a medical institution to get ambulance service"
          isProgressBar={false}
          isNetworkIssue={isNetworkIssue}
          onCloseInternetPress={() => setIsNetworkIssue(false)}
          onRetryPress={handleRetryPress}
        />

        <RegionPopUp
          modalTitle="Filter by Location"
          showModal={showModal}
          data={store?.dashboard?.response.data}
          clickHandler={() => setShowModal(false)}
          locationAccess={locationAccess}
          selected={regionFilterSelected}
          onChangeRegion={(region) => {
            if (region === true) {
              setShowModal(false);

              //region = true means currentLocation
              setTimeout(() => {
                getAmbulanceWithLocation();
                setSearch("");
              }, 500);
            } else if (region === false) {
              onPressAllRegion((data) => {
                setData(data);
                setRegionFilterSelected(false);
                setSearch("");
              });
              //region = false means allregion
            } else {
              onPressAllRegion((cb) => {
                setData(cb.filter((v) => v.city === region.slug));
                setRegionFilterSelected(region);
                setSearch("");
              });
            }

            setFocused(false);
          }}
        />

        <FlatList
          testID="ambulanceServices-flatlist-view"
          accessibilityLabel="ambulanceServices-flatlist-view"
          refreshControl={
            <RefreshControl refreshing={loading}></RefreshControl>
          }
          // contentContainerStyle={{ paddingHorizontal: wp(4) }}
          data={data1}
          ListHeaderComponent={
            <View>
              <View style={style.searchCard}>
                <SearchAutoCompleteInput
                  focused={focused}
                  setFocused={setFocused}
                  data={store?.ambulanceServices?.response?.data}
                  title={"Search by Medical Institutions"}
                  modalTitle={""}
                  search={search}
                  placeHolder={"Search by Medical Institution"}
                  onPressFilter={() => {
                    if (!loading) {
                      loadData();
                      setShowModal(true);
                    } else {
                    }
                  }}
                  setSearch={setSearch}
                  onPressModalSearchListCard={(item) => {
                    setRegionFilterSelected(false);
                    setData(store?.ambulanceServices?.response?.data);
                    setTimeout(() => {
                      setSearch(item.name);
                      // setData1(
                      //   store?.ambulanceServices?.response?.data.filter((v) => {
                      //     if (
                      //       v?.name
                      //         .replace(/[.*+?^${}()|[\]\\]/g, "")
                      //         .toLowerCase()
                      //         ?.search(
                      //           search
                      //             .replace(/[.*+?^${}()|[\]\\]/g, "")
                      //             .toLowerCase()
                      //         ) < 0
                      //     ) {
                      //       return false;
                      //     } else {
                      //       return true;
                      //     }
                      //   })
                      // );
                    }, 200);
                  }}
                ></SearchAutoCompleteInput>
              </View>
              {regionFilterSelected === false ? (
                <></>
              ) : (
                <View
                  style={[
                    style.tagBoxContainer,
                    {
                      backgroundColor:
                        regionFilterSelected === true ? "white" : "white",
                    },
                  ]}
                >
                  <TagBox
                    text={
                      regionFilterSelected === true
                        ? "Current Location"
                        : regionFilterSelected === false
                        ? "All Regions"
                        : regionFilterSelected.name
                    }
                    onPress={() => {
                      onPressAllRegion((data) => {
                        setData(data);
                        setRegionFilterSelected(false);
                        setSearch("");
                      });
                      setFocused(false);
                    }}
                  />
                </View>
              )}
              <FontedText
                text={`${
                  regionFilterSelected === false && search == ""
                    ? "All"
                    : "Results"
                } (${data1?.length})`}
                fontSize={16}
                color={COLORS.darkestgray}
                customTextStyle={{
                  fontWeight: "bold",
                  marginTop: 20,
                  paddingHorizontal: wp(4),
                }}
              />
              <View style={style.verticalLine} />
            </View>
          }
          ListEmptyComponent={() => {
            return (
              <View style={{ height: hp(50) }}>
                <NoData></NoData>
              </View>
            );
          }}
          renderItem={({ item, index }) => {
            return (
              <AmbulanceResultCard
                customContainerStyle={{ paddingHorizontal: wp(4) }}
                hospitalName={item?.name}
                distance={item?.distance}
                location={[item?.address, item?.city_name, item?.province]
                  .filter((v) => v != "")
                  .join(", ")}
                helplineList={item.contact}
                onPress={() => {}}
              ></AmbulanceResultCard>
            );
          }}
        ></FlatList>
      </View>
    </>
  );
};

export { AmbulanceServices };
