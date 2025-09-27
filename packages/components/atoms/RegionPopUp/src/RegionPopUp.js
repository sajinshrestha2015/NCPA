import {
  Text,
  View,
  FlatList,
  Image,
  Linking,
  TouchableOpacity,
} from "react-native";
import React, { useEffect } from "react";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import { Modal } from "@metlife-one/modal";

import styles from "./RegionPopUpStyles";
import { exclaim } from "../assets";
import { xdmEdgeSendEvent } from "@metlife-one/helper";
import { useAuth } from "@metlife-apac/react-hooks";

/**
 * @function RegionPopUp design used  to show items inside Modal.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const RegionPopUp = ({
  showModal,
  clickHandler,
  showBackArrow,
  backHandler,
  data = [],
  modalTitle = "modalTitle",
  locationAccess = false,
  location = true,
  selected = false,
  allRegion = true,
  onChangeRegion = (region) => {
    //region = true means currentLocation
    //region = false means allregion
    //region = object mean selected region
  },
}) => {
  return (
    <Modal
      isVisible={showModal}
      onPressClose={clickHandler}
      onPressBackdrop={clickHandler}
      showBackButton={showBackArrow}
      onPressBack={backHandler}
      customContainerStyle={{
        height: "100%",
        paddingBottom: wp(6),
      }}
      title={modalTitle}
    >
      <View>
        <FlatList
          ListHeaderComponent={() => (
            <View>
              {location && (
                <View style={styles.cuurentLocView}>
                  {!locationAccess ? (
                    <TouchableOpacity onPress={() => onChangeRegion(true)}>
                      <Text style={styles.locViewTxt}>Current Location</Text>
                      <View style={styles.locViewRow}>
                        <Image
                          resizeMode="contain"
                          source={exclaim}
                          style={styles.styleIcon}
                        />
                        <View style={styles.locView}>
                          <Text style={styles.locViewTxt1}>
                            Turn on
                            <Text
                              style={styles.locViewTxt2}
                              onPress={() => {
                                Linking.openSettings();
                              }}
                            >
                              {""} Location Services {""}
                            </Text>
                            to allow MetLife to determine your location to find
                            the nearest provider.
                          </Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity onPress={() => onChangeRegion(true)}>
                      <Text
                        style={[
                          selected === true
                            ? styles.listViewTitle
                            : styles.listTxt,
                        ]}
                      >
                        Current Location
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              )}

              {allRegion && (
                <TouchableOpacity
                  onPress={() => onChangeRegion(false)}
                  style={styles.listView}
                >
                  <Text
                    style={
                      selected === false ? styles.listViewTitle : styles.listTxt
                    }
                  >
                    All Regions
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: wp(50) }}
          data={data}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              testID={"region-" + index}
              accessibilityLabel={"region-" + index}
              onPress={() => onChangeRegion(item)}
              style={styles.listView}
            >
              <Text
                style={
                  selected?.name == item?.name || selected?.name === item?.slug
                    ? styles.listViewTitle
                    : styles.listTxt
                }
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </Modal>
  );
};

export default RegionPopUp;
