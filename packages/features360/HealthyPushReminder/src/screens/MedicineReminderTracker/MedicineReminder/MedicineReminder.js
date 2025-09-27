import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Animated,
  Platform,
} from "react-native";
import moment from "moment";
import { useIsFocused } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import DropShadow from "react-native-drop-shadow";

import styles from "./MedicineReminderStyles";
import { Back, Medicine } from "../../../../assets";

import * as assets from "@metlife-one/assets";
import { HeaderInnerPage } from "@metlife-one/header/src";
import { MedicineIntakeNoData } from "@metlife-one/medicineintakenodata";
import { MedicineTrackerCard } from "@metlife-one/medicinetrackercard";
import { Button } from "@metlife-one/button";
import { PastMedicineTrackCard } from "@metlife-one/pastmedicinetrackcard";
import { useAuth } from "@metlife-apac/react-hooks";

import {
  selectFromMedicineIntakeReminderJoinFrequency,
  tableEnum,
  updateTables,
} from "../../../options/sqliteDatabase";

const deviceWidth = Dimensions.get("screen").width;

const MedicineReminder = ({ navigation }) => {
  const isFocused = useIsFocused();
  const insets = useSafeAreaInsets();

  const scrollY = new Animated.Value(0);
  const diffClamp = Animated.diffClamp(scrollY, 0, 116);
  const translateY = diffClamp.interpolate({
    inputRange: [0, 116],
    outputRange: [0, -116],
    extrapolate: "clamp",
  });

  /**
   * state to feed in flatlist
   */
  const [medicineData, setMedicineData] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const flatListref = useRef(null);
  const { profile } = useAuth();

  /**
   *
   * @returns a structured medicine format to render in the screen
   * Eg:
   * [
   *  {date: "2023-08-15", data: [{time: "08:00 AM", data: medicineObject}, {time: "08:07", data: medicineObject}]},
   *  {date: "2023-08-16", data: [{time: "08:00 AM", data: medicineObject}]}
   * ]
   * @author Shreejala Tuladhar
   */
  const getMedicineDataAndFormat = async () => {
    const medicine = await selectFromMedicineIntakeReminderJoinFrequency(
      profile?.userName || ""
    );

    const groupedData = Object.entries(
      medicine.reduce((result, obj) => {
        const key = moment(obj.date_time, "YYYY-MM-DD HH:mm:ss").format(
          "YYYY-MM-DD"
        );
        if (!result[key]) {
          result[key] = [];
        }
        result[key].push(obj);
        return result;
      }, {})
    ).map(([key, values]) => ({ date: key, data: values }));

    const nestedGroupedData = groupedData.map((itm) => {
      return {
        date: itm.date,
        data: Object.entries(
          itm.data.reduce((result, obj) => {
            const key = moment(obj.date_time, "YYYY-MM-DD HH:mm:ss").format(
              "hh:mm A"
            );

            if (!result[key]) {
              result[key] = [];
            }

            result[key].push(obj);
            return result;
          }, {})
        ).map(([key, values]) => ({ time: key, data: values })),
      };
    });

    setMedicineData(nestedGroupedData);

    return nestedGroupedData;
  };

  /**
   * a function to get the list of all the medicine reminders to render in the screen.
   * @author Shreejala Tuladhar
   */
  const getMedicineData = async () => {
    const nestedGroupedData = await getMedicineDataAndFormat();

    /**
     * The array of medicine reminders (nestedGroupedData) is fed to FlatList. The following logic includes initial rendering the medicine reminder of the current date. For this, medicine reminder date is compared with the current date.
     */
    const currentDateIndex = nestedGroupedData.findIndex(
      (i) =>
        moment(i?.date).format("YYYY-MM-DD") === moment().format("YYYY-MM-DD")
    );

    if (currentDateIndex > -1) {
      setSelectedIndex(currentDateIndex);
      scrollToIndex(currentDateIndex);
    } else {
      if (Array.isArray(medicineData) && medicineData.length) {
        setSelectedIndex(0);
        scrollToIndex(0);
      }
    }
  };

  /**
   * a function to scroll to specific index of medicineData flatlist
   * @param {number} index
   */
  const scrollToIndex = (index) => {
    flatListref?.current?.scrollToIndex({
      index,
      animated: true,
      viewPosition: 0,
    });
  };

  /**
   * triggers the function evertime the screen is focused.
   * @author Shreejala Tuladhar
   */
  useEffect(() => {
    getMedicineData();
  }, [isFocused]);

  const handleBackClick = () => {
    scrollToIndex(selectedIndex - 1);
    setSelectedIndex((prevSelectedIndex) => prevSelectedIndex - 1);
  };

  const handleNextClick = () => {
    scrollToIndex(selectedIndex + 1);
    setSelectedIndex((prevSelectedIndex) => prevSelectedIndex + 1);
  };

  const isReminderEditable = () => {
    let val = false;

    if (
      Array.isArray(medicineData) &&
      medicineData.length &&
      medicineData[selectedIndex]
    ) {
      const dateKey = medicineData[selectedIndex]?.date;
      if (
        moment(dateKey).format("YYYY-MM-DD") == moment().format("YYYY-MM-DD")
      ) {
        val = "today";
      }
      if (
        moment(dateKey).format("YYYY-MM-DD") > moment().format("YYYY-MM-DD")
      ) {
        val =
          moment(dateKey).format("YYYY-MM-DD") > moment().format("YYYY-MM-DD");
      }
    }

    return val;
  };

  /**
   * a function to get the user readable reminder date.
   * @returns string Eg: Monday, Aug 15 2023
   */
  const getLabel = () => {
    let lbl = "";
    if (
      Array.isArray(medicineData) &&
      medicineData.length &&
      medicineData[selectedIndex]
    ) {
      const dateKey = medicineData[selectedIndex].date;
      const day = moment(dateKey, "YYYY-MM-DD HH:mm:ss").format("dddd");
      const newDate = moment(dateKey, "YYYY-MM-DD HH:mm:ss").format("D");

      const month = moment(dateKey, "YYYY-MM-DD HH:mm:ss").format("MMM");
      const year = moment(dateKey, "YYYY-MM-DD HH:mm:ss").format("YYYY");

      lbl = `${
        moment(dateKey).format("YYYY-MM-DD") === moment().format("YYYY-MM-DD")
          ? "Today"
          : `${day}`
      }, ${month} ${newDate} ${year}`;
    }

    return lbl;
  };

  /**
   * a function to get the total dose of the specific medicine at the specific time
   * @param {string} time Eg: 08:00 AM
   * @param {Array} timeDoseArr [{"time":"08:00 AM","dose":1},{"time":"07:00 PM","dose":1}]
   * @returns string Eg: 1
   */
  const getMedicineDoseByTime = (time, timeDoseArr) => {
    const parsedTimeDose = JSON.parse(timeDoseArr);
    const foundItem =
      Array.isArray(parsedTimeDose) &&
      parsedTimeDose.find((i) => i?.time === time);

    return foundItem?.dose ? `${foundItem?.dose}` : "1";
  };

  const isBackDisabled = () => {
    return selectedIndex === 0;
  };

  const isNextDisabled = () => {
    return (
      Array.isArray(medicineData) && selectedIndex === medicineData?.length - 1
    );
  };

  /**
   * a function to get the "day" of the reminder
   * @param {string} dateTime Eg: 2023-08-21 08:00:56
   * @returns string Eg: Monday
   */
  const getScheduledDay = (dateTime) => {
    let formattedDay = "";

    if (dateTime) {
      const day = moment(dateTime, "YYYY-MM-DD HH:mm:ss").format("dddd");
      formattedDay =
        moment(dateTime).format("YYYY-MM-DD") === moment().format("YYYY-MM-DD")
          ? "Today"
          : day;
    }
    return formattedDay;
  };

  /**
   * a function to update actions of medicine reminder (Take/Skip)
   * @param {object} selectedMedicine Eg: Selected medicine object
   * @param {string} type Eg: take/skip
   *
   */
  const handleMedicineAction = async (selectedMedicine, type) => {
    /**
     * if any action is triggered (skip/take), the local notification should be disabled.
     * @author Rahul
     */
    await updateTables(
      {
        reminder_status: selectedMedicine?.reminder_status === type ? "" : type,
      },
      { id: selectedMedicine.rem_notifi_id },
      tableEnum.reminderNotification
    );

    getMedicineDataAndFormat();
  };

  return (
    <View style={styles.main}>
      <HeaderInnerPage
        showLoginButton={false}
        title="Medicine Reminder & Tracker"
        showCloseButton={false}
        onPressBack={() => navigation.goBack()}
        customStyle={{ zIndex: 2 }}
      />

      {Array.isArray(medicineData) && medicineData.length > 0 ? (
        <View style={{ flex: 1 }}>
          <Animated.View
            style={{
              transform: [
                {
                  translateY: translateY,
                },
              ],
              elevation: 4,
              zIndex: 1,
            }}
          >
            <View style={styles.header}>
              <View style={styles.rowSelf}>
                <TouchableOpacity
                  onPress={handleBackClick}
                  disabled={isBackDisabled()}
                >
                  <Image
                    resizeMode="contain"
                    source={Back}
                    style={[
                      styles.closeIcon,
                      isBackDisabled() && {
                        tintColor: assets.neutralDarkColor,
                      },
                    ]}
                  />
                </TouchableOpacity>

                <Text style={styles.dateTxt}>{getLabel()}</Text>

                <TouchableOpacity
                  onPress={handleNextClick}
                  disabled={isNextDisabled()}
                >
                  <Image
                    resizeMode="contain"
                    source={Back}
                    style={[
                      styles.closeIcon1,
                      isNextDisabled() && {
                        tintColor: assets.neutralDarkColor,
                      },
                    ]}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.space}>
                <View style={styles.row}>
                  <Image
                    resizeMode="contain"
                    source={Medicine}
                    style={styles.medicineIcon}
                  />
                  <Text style={styles.medicineTxt}>Medicine Tracker</Text>
                </View>

                {isReminderEditable() && (
                  <Text
                    onPress={() => navigation.navigate("EditMedicineReminder")}
                    style={styles.editTxt}
                  >
                    Edit Reminders
                  </Text>
                )}
              </View>
            </View>
          </Animated.View>

          <FlatList
            ref={flatListref}
            horizontal
            data={medicineData}
            initialScrollIndex={
              medicineData.length > selectedIndex ? selectedIndex : 0
            }
            nestedScrollEnabled
            getItemLayout={(_, index) => ({
              length: deviceWidth,
              offset: deviceWidth * index,
              index,
            })}
            scrollEnabled={false}
            renderItem={({ item }) => {
              return (
                <View
                  style={{
                    width: deviceWidth,
                    flex: 1,
                  }}
                >
                  <Animated.ScrollView
                    bounces={false}
                    contentContainerStyle={{ paddingTop: 116 }}
                    onScroll={(e) => {
                      const offsetY = e.nativeEvent.contentOffset.y;
                      scrollY.setValue(offsetY);
                    }}
                    nestedScrollEnabled
                    //scrollEventThrottle={16}
                  >
                    {Array.isArray(item?.data) &&
                      item?.data.map((item2, index) => {
                        return (
                          <View key={index} style={styles.padding}>
                            <Text style={styles.time}>{item2?.time || ""}</Text>

                            {Array.isArray(item2?.data) &&
                              item2?.data?.map((item3, index) =>
                                isReminderEditable() ? (
                                  <MedicineTrackerCard
                                    key={index}
                                    medicineName={item3?.medication_name}
                                    totalDose={getMedicineDoseByTime(
                                      item2?.time,
                                      item3?.time
                                    )}
                                    showAdd={isReminderEditable() == "today"}
                                    reminderStatus={
                                      item3?.is_enabled === 0 ? "Off" : "On"
                                    }
                                    scheduledTime={`${
                                      item2?.time
                                    }, ${getScheduledDay(item3?.date_time)}`}
                                    strength={`${item3?.strength || ""}`}
                                    units={item3?.units}
                                    instruction={item3?.instruction}
                                    onActionClick={(type) => {
                                      handleMedicineAction(item3, type);
                                    }}
                                    isReminderDisabled={item3?.is_enabled === 0}
                                    medReminderStatus={
                                      item3?.reminder_status || ""
                                    }
                                  />
                                ) : (
                                  <PastMedicineTrackCard
                                    key={index}
                                    medicineName={item3?.medication_name}
                                    totalDose={getMedicineDoseByTime(
                                      item2?.time,
                                      item3?.time
                                    )}
                                    medReminderStatus={
                                      item3?.reminder_status || ""
                                    }
                                  />
                                )
                              )}
                          </View>
                        );
                      })}
                  </Animated.ScrollView>
                </View>
              );
            }}
            keyExtractor={(_, index) => index.toString()}
            pagingEnabled
            showsHorizontalScrollIndicator={false}
          />
          <DropShadow
            style={{
              shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: -1,
              },
              shadowOpacity: Platform.OS === "android" ? 0.08 : 0.15,
              shadowRadius: Platform.OS === "androidx" ? 3 : 4,
            }}
          >
            <View style={styles.bottom}>
              <Button
                onPress={() => navigation.navigate("AddMedicine")}
                text={"Add New Medicine"}
                primary={false}
              />
            </View>
          </DropShadow>
        </View>
      ) : (
        <View style={styles.center}>
          <MedicineIntakeNoData
            onPress={() => navigation.navigate("AddMedicine")}
          />
        </View>
      )}
    </View>
  );
};

export default MedicineReminder;
