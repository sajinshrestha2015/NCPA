import React, { useState, useEffect } from "react";
import {
  View,
  ScrollView,
  Text,
  Image,
  TouchableOpacity,
  RefreshControl,
  Platform,
} from "react-native";
import * as assets from "@metlife-one/assets";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { isEmpty } from "lodash";
import { Controller, useForm } from "react-hook-form";
import moment from "moment";

import { Drop, GlassTimer } from "../../../assets";
import styles from "./DrinkWaterReminderStyles";

import { HeaderInnerPage } from "@metlife-one/header/src";
import { DateSelector } from "@metlife-one/dateselector";
import CustomSwitch from "@metlife-one/customswitch/CustomSwitch";
import { ReminderDurationModal } from "@metlife-one/reminderdurationdodal";
import { Button } from "@metlife-one/button/src";
import { SetTime } from "@metlife-one/settime";
import TimePicker from "@metlife-one/timepicker/src/TimePicker";
import { CustomizeGoalModal } from "@metlife-one/customizegoalmodal";
import { ShowGlass } from "@metlife-one/showglass";
import {
  enableReminder,
  disableReminder,
} from "../EditDrinkWaterReminder/EditDrinkWaterReminder";
import {
  selectTables,
  tableEnum,
  updateTables,
} from "../../options/sqliteDatabase";
import { drinkWaterTakenReminderFunction, reminderEnum } from "../../helper";
import { useAuth } from "@metlife-apac/react-hooks";
import Toast from "react-native-toast-message";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const DrinkWaterReminder = ({ navigation }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
    watch,
  } = useForm({
    mode: "onSubmit",
    defaultValues: {
      preferredDate: "",
      goal: 8,
      startDate: moment().format("YYYY-MM-DD"),
      startTime: moment().format("hh:mm A"),
      interval: "1",
    },
  });
  const values = watch();
  const [myDrinkData, setMyDrinkData] = useState([]);
  const [reminder, setReminder] = useState(null);
  const [sendReminderToogle, setSendReminderToogle] = useState(true);
  const [openCustomizeModal, setOpenCustomizeModal] = useState(false);
  const [openSetGoal, setOpenSetGoal] = useState(false);

  const [selectTimeInterval, setSelectTimeInterval] = useState();
  const [reminderDurationIndex, setReminderDurationIndex] = useState(null);

  const [showStartTime, setShowStartTime] = useState(false);
  const [showEndTime, setShowEndTime] = useState(false);

  const [iosStartDate, setIosStartDate] = useState(new Date());
  const [iosEndDate, setIosEndDate] = useState(new Date());

  const auth = useAuth();
  const [reminderId, setReminderId] = useState(null);
  const [selectGlass, setSelectGlass] = useState([]);

  const onToogleSwitch = () => setSendReminderToogle(!sendReminderToogle);

  const handleApplyPress = (
    data,
    cb = () => {
      navigation.navigate("HealthyPushReminderList");
    },
    onFalseCB = () => {}
  ) => {
    const startTime = moment(data?.startTime, "hh:mm A");
    const endTime = moment(data?.endTime, "hh:mm A");
    const diffMinutes = Math.abs(endTime.diff(startTime, "minutes"));
    if (diffMinutes < data?.preferredTime * 60) {
      Toast.show({
        type: "error",
        text1: `Time difference is less than ${data?.preferredTime} hour(s)`,
      });
      return;
    }

    const newData = {
      ...data,
      startDate: data?.startDate,
      startTime: data?.startTime,
      endDate: data?.endDate,
      endTime: data?.endTime,
      goal: data?.goal,
      frequencyType: data?.reminderFrequency,
      reminderType: reminderEnum.drinkwater,
      isEnabled: reminder,
      remind_even_if: sendReminderToogle,
      interval: data?.preferredTime,
      username: auth?.profile?.userName || "",
      hasEndDate: data?.reminderDuration === "Until specific end date",
    };

    try {
      enableReminder(newData, reminderId, setReminder, auth, cb, onFalseCB);
    } catch (e) {}
  };
  const [userReminder, setUserReminder] = useState({});
  // Get data from the table to get any record present for the logged-in user (for editing)
  const checkAlreadyCreatedReminder = async () => {
    try {
      // Get data from table if any to prefill the data of the logged in user
      const response = await selectTables(
        tableEnum.waterIntake,
        false,
        {
          user_id: auth?.profile?.userName || "",
        },
        1,
        "",
        "ORDER BY start_date DESC"
      );

      if (Array.isArray(response) && response.length > 0) {
        //Pre populating data present in the DB for view/editing
        const {
          id,
          start_date,
          end_date,
          start_time,
          end_time,
          frequency,
          is_enabled,
          remind_even_if,
          interval,
          goal,
          user_id,
        } = response[0];
        setValue("goal", goal);
        setReminder(is_enabled === 1 ? 1 : null);
        setSendReminderToogle(remind_even_if);

        if (!isEmpty(response)) {
          setUserReminder(response[0]);
        }

        // setReminderFrequency(frequency);
        // setFrequencyIndex(
        //   frequency === "Everyday"
        //     ? 0
        //     : frequency === "Weekdays"
        //     ? 1
        //     : frequency === "Weekends"
        //     ? 2
        //     : 3
        // );

        setValue("reminderFrequency", frequency);

        setValue("remind_even_if", remind_even_if);

        setValue(
          "preferredTime",
          parseInt(interval) ? "1" : interval?.toString()
        );

        setValue("startTime", start_time);

        setValue("endTime", end_time);

        setValue("startDate", start_date);
        setValue(
          "reminderDuration",
          end_date === "" ? "No end date" : "Until specific end date"
        );
        setValue("endDate", end_date);

        setReminderId(id);
        setReminderDurationIndex(end_date === "" ? 0 : 1);
      }
    } catch (err) {}
  };

  useEffect(() => {
    onLoad();
    checkAlreadyCreatedReminder();
  }, []);
  useEffect(() => {
    if (reminder === true) {
      if (!isEmpty(userReminder)) {
        handleApplyPress(values, false, () => {
          checkAlreadyCreatedReminder();
        });
      }
    } else if (reminder === false) {
      disableReminder(reminderId, auth, () => {
        checkAlreadyCreatedReminder();
      });
    } else {
    }
  }, [reminder]);
  useEffect(() => {
    setValue("remind_even_if", sendReminderToogle);
  }, [sendReminderToogle]);
  const [loading, setLoading] = useState(false);
  const dranked = myDrinkData.filter((v) => {
    return (
      v?.reminder_status == "taken" &&
      moment(v?.date_time, "YYYY-MM-DD HH:mm:ss").format("YYYY-MM-DD") ==
        moment().format("YYYY-MM-DD")
    );
  });
  const toDrink = myDrinkData.filter(
    (v) =>
      v?.reminder_status == "" &&
      moment(v?.date_time, "YYYY-MM-DD HH:mm:ss").unix() < moment().unix()
  );
  const onLoad = () => {
    setLoading(true);
    selectTables(
      tableEnum.reminderNotification,
      false,
      {
        user_id: (auth?.profile?.userName || "")?.toString(),
        "DATE(date_time)": moment().format("YYYY-MM-DD"),
        reminder_type: reminderEnum.drinkwater,
      },
      400
    )
      .then((res) => {
        setMyDrinkData(res);
        setSelectGlass(res.filter((v) => v?.reminder_status == "taken"));
      })
      .catch((e) => {});
    selectTables(tableEnum.waterIntake)
      .then((res) => {
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
      });
  };
  const EditForm = () => (
    <>
      <Text style={styles.titleTxt}>Set Drink Water Reminder</Text>
      <View style={styles.margin}>
        <Controller
          control={control}
          render={({ field: { onChange, value } }, ...props) => {
            return (
              <ReminderDurationModal
                setOnselectDuration={setSelectTimeInterval}
                onselectDuration={selectTimeInterval}
                value={
                  value === undefined
                    ? ""
                    : value > 1
                    ? "Every " + value + " hours"
                    : "Every " + value + " hour"
                }
                errMsg={errors?.preferredTime?.message}
                placeHolder={"Reminder Time Interval (in hrs)"}
                data={[
                  { label: "Every 1 hour", value: 1 },
                  { label: "Every 2 hours", value: 2 },
                  { label: "Every 3 hours", value: 3 },
                ]}
                title={"Reminder Time Interval"}
                onDurationPressed={(value) => {
                  onChange(value);
                }}
                {...props}
              />
            );
          }}
          name="preferredTime"
          rules={{
            required: {
              value: true,
              message: "This field is required.",
            },
          }}
        />
      </View>
      <View>
        <View style={styles.margin}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }, ...props) => {
              return (
                <>
                  <SetTime
                    placeHolder={"Start Time"}
                    onPress={() => {
                      setShowStartTime(true);
                      setShowEndTime(false);
                    }}
                    value={value}
                    errMsg={errors?.startTime?.message}
                  />
                  {showStartTime && (
                    <TimePicker
                      testID="dateTimePicker-startTime"
                      accessibilityLabel="dateTimePicker-startTime"
                      time={
                        iosStartDate == null
                          ? value && moment(value, "hh:mm A").toDate()
                          : moment(iosEndDate).toDate()
                      }
                      onTimeArrayChange={(event, selectedTime) => {
                        setValue("endTime", undefined);
                        if (Platform.OS == "android") {
                          if (event.type === "set") {
                            setShowStartTime(false);
                            setShowEndTime(false);

                            onChange(moment(selectedTime).format("hh:mm A"));

                            return;
                          }

                          return;
                        }
                        setIosStartDate(selectedTime);
                      }}
                      onCloseTimePicker={() => {
                        setShowStartTime(false);
                        if (Platform.OS == "ios") {
                          onChange(
                            moment(iosStartDate || new Date()).format("hh:mm A")
                          );
                        }
                      }}
                      onCancelTimePicker={() => setShowStartTime(false)}
                      showDateTime={showStartTime}
                    />
                  )}
                </>
              );
            }}
            name="startTime"
            rules={{
              required: {
                value: true,
                message: "This field is required.",
              },
            }}
          />
        </View>
      </View>
      <View>
        <View style={styles.margin}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }, ...props) => {
              return (
                <>
                  <SetTime
                    onPress={() => {
                      setShowStartTime(false);
                      setShowEndTime(!showEndTime);
                    }}
                    placeHolder={"End Time"}
                    value={value}
                    errMsg={errors?.endTime?.message}
                  />
                  {showEndTime && (
                    <TimePicker
                      testID="dateTimePicker-endTime"
                      accessibilityLabel="dateTimePicker-endTime"
                      minimumDate={
                        values?.startTime
                          ? moment(values?.startTime, "hh:mm A")
                              // .add(values?.preferredTime, "hours")
                              .toDate()
                          : new Date()
                      }
                      time={
                        iosEndDate == null
                          ? value && moment(value, "hh:mm A").toDate()
                          : moment(iosEndDate).toDate()
                      }
                      onTimeArrayChange={(event, selectedTime) => {
                        const getDate = values?.startTime
                          ? moment(values?.startTime, "hh:mm A").toDate()
                          : new Date();
                        if (Platform.OS == "android") {
                          if (getDate > selectedTime) {
                            Toast.show({
                              text1:
                                "Ensure the end time is after the start time",
                              type: "error",
                            });
                            setShowEndTime(false);
                            return;
                          }
                        }
                        if (Platform.OS == "android") {
                          if (event.type === "set") {
                            setShowEndTime(false);
                            setShowStartTime(false);

                            onChange(moment(selectedTime).format("hh:mm A"));
                            return;
                          }

                          return;
                        }

                        setIosEndDate(selectedTime);
                      }}
                      onCloseTimePicker={() => {
                        setShowEndTime(false);
                        if (Platform.OS == "ios") {
                          onChange(
                            moment(iosEndDate || new Date()).format("hh:mm A")
                          );
                        }
                      }}
                      onCancelTimePicker={() => setShowEndTime(false)}
                      showDateTime={showEndTime}
                    />
                  )}
                </>
              );
            }}
            name="endTime"
            rules={{
              required: {
                value: true,
                message: "This field is required.",
              },
            }}
          />
        </View>
      </View>
      <CustomSwitch
        testID="remindme-evenif-btn"
        accessibilityLabel="remindme-evenif-btn"
        labelStyle={styles.switchLabel}
        CustomContainerStyle={styles.switchStyle1}
        label="Keep sending me reminder even if my daily goal is accomplished"
        onToggle={onToogleSwitch}
        isOn={sendReminderToogle}
        labelView={styles.labelView}
      />
      <View>
        <Text style={styles.titleTxt}>Reminder Duration</Text>
        <View style={styles.margin}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }, ...props) => {
              return (
                <DateSelector
                  testID="dateTimePicker-reminderDuration-startDate"
                  accessibilityLabel="dateTimePicker-reminderDuration-startDate"
                  value={value}
                  placeHolder={"Start Date"}
                  errMsg={errors?.preferredDate?.message}
                  calendarTitle={"Start Date"}
                  onDayPress={(val) => {
                    onChange(val);
                    setValue("endDate", "");
                  }}
                  disabledCurrentDate={false}
                  isWeekEndsDisabled={false}
                  {...props}
                />
              );
            }}
            name="startDate"
            rules={{
              required: {
                value: true,
                message: "This field is required.",
              },
            }}
          />
        </View>

        <View style={styles.margin}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }, ...props) => {
              return (
                <ReminderDurationModal
                  value={value}
                  placeHolder={"Reminder Duration"}
                  reminderDurationIndex={reminderDurationIndex}
                  setReminderDurationIndex={setReminderDurationIndex}
                  errMsg={errors?.reminderDuration?.message}
                  title={"Reminder Duration"}
                  onDurationPressed={onChange}
                  testID="until-duration"
                  accessibilityLabel="until-duration"
                  {...props}
                />
              );
            }}
            name="reminderDuration"
            rules={{
              required: {
                value: true,
                message: "This field is required.",
              },
            }}
          />
        </View>
        {reminderDurationIndex === 1 && (
          <View style={styles.margin}>
            <Controller
              control={control}
              render={({ field: { onChange, value } }, ...props) => {
                return (
                  <DateSelector
                    testID="dateTimePicker-endDate"
                    accessibilityLabel="dateTimePicker-endDate"
                    value={value}
                    placeHolder={"End Date"}
                    errMsg={errors?.endDate?.message || ""}
                    calendarTitle={"End Date"}
                    onDayPress={onChange}
                    disabledCurrentDate={false}
                    isWeekEndsDisabled={false}
                    minDate={
                      values?.startDate !== "" &&
                      moment(values?.startDate).isAfter(moment())
                        ? moment(values?.startDate).format("YYYY-MM-DD")
                        : moment().format("YYYY-MM-DD")
                    }
                    maxDate={
                      values?.startDate !== ""
                        ? moment(values?.startDate)
                            .clone()
                            .add(1, "year")
                            .format("YYYY-MM-DD")
                        : moment().clone().add(1, "year").format("YYYY-MM-DD")
                    }
                    {...props}
                  />
                );
              }}
              name="endDate"
              rules={{
                required: {
                  value: true,
                  message: "This field is required.",
                },
              }}
            />
          </View>
        )}
      </View>
    </>
  );
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.main, { paddingBottom: insets?.bottom || wp(4) }]}>
      <HeaderInnerPage
        title="Drink Water Reminder & Tracker"
        showCloseButton={false}
        onPressBack={() => navigation.goBack()}
      />
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={() => {
              onLoad();
            }}
          ></RefreshControl>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[{ backgroundColor: assets.neutralColor }]}
      >
        <View style={styles.container1}>
          <View style={styles.spacerow}>
            <View style={styles.row}>
              <Image
                resizeMode="contain"
                source={Drop}
                style={styles.dropIcon}
              />
              <Text style={styles.trackerTxt}>Water Intake Tracker</Text>
            </View>

            <View>
              {!isEmpty(userReminder) ? (
                <TouchableOpacity
                  testID={"button-customize-goal"}
                  accessibilityLabel={"button-customize-goal"}
                  onPress={() => setOpenCustomizeModal(true)}
                >
                  <Text style={styles.styleTxt}>Customise goal</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  testID={"button-set-goal"}
                  accessibilityLabel={"button-set-goal"}
                  onPress={() => setOpenSetGoal(true)}
                >
                  <Text style={styles.styleTxt}>Set goal</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          <View>
            <View style={styles.left}>
              <Text style={styles.numeric}>
                {selectGlass.length * 250}
                <Text style={{ fontSize: 16 }}>
                  {" "}
                  / {(values?.goal || 8) * 250}
                </Text>
              </Text>
              <Text style={styles.ml}>millilitre (ml)</Text>
            </View>

            <View style={styles.glassWrap}>
              {__DEV__ && console.warn("goal", values?.goal)}
              {[
                ...dranked,
                ...toDrink,
                ...[...new Array(values?.goal || 8)].map((v) => {
                  return {
                    user_id: auth?.profile?.userName,
                    notification_id: null,
                    reminder_id: userReminder?.reminder_id,
                    reminder_repeat: userReminder?.reminder_repeat,
                  };
                }),
              ]
                .splice(0, values?.goal || 8)
                .map((item, index) => {
                  return (
                    <View key={index} style={{}}>
                      <ShowGlass
                        testID={"glass-btn-" + index}
                        accessibilityLabel={"glass-btn-" + index}
                        showAddBtn={selectGlass.length === index}
                        isFull={
                          selectGlass.length - 1 >= index ||
                          item?.reminder_status == "taken"
                        }
                        isSkipped={
                          item?.reminder_status == "" ||
                          item?.reminder_status == "skipped"
                        }
                        onPress={async () => {
                          if (item?.reminder_status) {
                            await updateTables(
                              {
                                ...item,
                                id: dranked[dranked.length - 1].id,
                                reminder_status: null,
                              },
                              { id: dranked[dranked.length - 1].id },
                              tableEnum.reminderNotification
                            );
                            onLoad();
                          } else {
                            if (selectGlass.length === index) {
                              setSelectGlass([...selectGlass, item]);
                              drinkWaterTakenReminderFunction(item, () => {
                                onLoad();
                              });
                            }
                          }
                        }}
                        activeOpacity={
                          item?.reminder_status
                            ? 0
                            : selectGlass.length === index
                            ? 0
                            : 1
                        }
                      />
                    </View>
                  );
                })}
            </View>

            <Text style={styles.noteTxt}>
              Note:1 glass of water equivalent to 250 ml.
            </Text>

            <View style={styles.container2}>
              <View style={styles.container3}>
                <View style={styles.flex}>
                  <Text style={styles.styleTxt1}>
                    View your water intake history to track patterns in drinking
                    habits and to keep yourself motivated towards your goals.
                  </Text>
                </View>
                <Image
                  resizeMode="contain"
                  source={GlassTimer}
                  style={styles.iconG}
                />
              </View>
              <TouchableOpacity
                onPress={() => navigation.navigate("WaterIntakeHistory")}
              >
                <Text style={styles.styleTxt2}>View water intake history</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.container}>
          {loading === false && (
            <CustomSwitch
              testID="drinkwater-reminder-swtich"
              accessibilityLabel="drinkwater-reminder-swtich"
              labelStyle={styles.switchLabel}
              CustomContainerStyle={styles.switchStyle}
              label="Send me a reminder"
              onToggle={() => {
                setReminder(!reminder);
              }}
              isOn={reminder}
            />
          )}

          {reminder && (
            <View>
              <View style={styles.lineView} />
              {!isEmpty(userReminder) ? (
                <View style={styles.container3}>
                  <Text style={styles.ml}>
                    Every {userReminder?.interval} hour: {values?.startTime} -{" "}
                    {values?.endTime}
                  </Text>
                  <TouchableOpacity
                    testID="edit-btn-drinkwater"
                    accessibilityLabel="edit-btn-drinkwater"
                    onPress={() =>
                      navigation.navigate("EditDrinkWaterReminder")
                    }
                  >
                    <Text style={styles.styleTxt}>Edit</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                EditForm()
              )}
            </View>
          )}
        </View>
      </ScrollView>
      {!isEmpty(userReminder) ? (
        <CustomizeGoalModal
          title="Customise Goal"
          goal={values?.goal}
          showModal={openCustomizeModal}
          clickHandler={() => setOpenCustomizeModal(false)}
          onPress={(value) => {
            setValue("goal", value);
            handleApplyPress({ ...values, goal: value });
            setOpenCustomizeModal(false);
            //  setGoalState(value);
          }}
        />
      ) : (
        <CustomizeGoalModal
          title="Set Goal"
          goal={values.goal}
          showModal={openSetGoal}
          clickHandler={() => setOpenSetGoal(false)}
          onPress={(value) => {
            setValue("goal", value);
            setOpenSetGoal(false);
            setReminder(true);

            //  setGoalState(value);
          }}
        />
      )}
      {reminder && (
        <>
          {isEmpty(userReminder) && (
            <Button
              testID="drinkwater-save-btn"
              accessibilityLabel="drinkwater-save-btn"
              text="Save"
              onPress={() => {
                try {
                  handleSubmit((valid) => {
                    handleApplyPress(valid);
                  })();
                } catch (e) {}
              }}
              primary={true}
              whiteReversed={false}
              style={{
                marginHorizontal: wp(4),
              }}
            />
          )}
        </>
      )}
    </View>
  );
};

export default DrinkWaterReminder;
