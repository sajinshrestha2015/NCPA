import React, { useState, useEffect } from "react";
import { View, FlatList, Button, Alert, Platform } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import styles from "./HealthyPushReminderListStyles";
import { ReminderCard } from "@metlife-one/remindercard";
import { HeaderInnerPage } from "@metlife-one/header";
import { useAuth } from "@metlife-apac/react-hooks";
import { isEmpty } from "lodash";
import {
  createTables,
  deleteFromTables,
  selectTables,
  tableEnum,
} from "../../options/sqliteDatabase";
import { checkNotificationAndTable, createChanelId } from "../../helper";
import { reminderList } from "./HealthyPushReminderList.data";
import { RefreshControl } from "react-native";
import notifee from "@notifee/react-native";
import { useDispatch } from "react-redux";
import { opinatDecode } from "./opinat";

const HealthyPushReminderList = ({ navigation }) => {
  const auth = useAuth();
  const actions = useDispatch();
  const isFocused = useIsFocused();
  const [reminderData, setReminderData] = useState({
    exercise: null,
    standupWalk: null,
    drinkWater: null,
    medicineIntake: null,
  });
  const getScheduledReminders = async () => {
    try {
      const exercise = await selectTables(
        tableEnum.exerciseReminder,
        {
          table: tableEnum.exerciseFrequency,
          on: "exercise_reminder_id",
        },
        {
          is_enabled: 1,
          user_id: (auauth?.th?.profile?.userName || "")?.toString(),
        }
      );
      const standupWalk = await selectTables(
        tableEnum.standupWalkReminder,
        false,
        {
          is_enabled: 1,
          user_id: (auauth?.th?.profile?.userName || "")?.toString(),
        }
      );
      const drinkWater = await selectTables(tableEnum.waterIntake, false, {
        is_enabled: 1,
        user_id: (auauth?.th?.profile?.userName || "")?.toString(),
      });
      setReminderData((prevReminderData) => {
        return {
          ...prevReminderData,
          exercise: isEmpty(exercise) ? null : exercise[0],
          standupWalk: isEmpty(standupWalk) ? null : standupWalk[0],
          drinkWater: isEmpty(drinkWater) ? null : drinkWater[0],
        };
      });
    } catch (err) {}
  };
  const optimizeBatterySettings = async () => {
    if (
      (await notifee.isBatteryOptimizationEnabled()) &&
      Platform.OS == "android"
    ) {
      Alert.alert(
        "Disable Battery Optimization",
        "To get uninterrupted notifications, please disabled battery optimization",
        [
          {
            text: "Open Settings",
            onPress: async () => {
              await notifee.openBatteryOptimizationSettings();
            },
          },
          {
            text: "Cancel",
            onPress: () => {},
          },
        ],
        { cancelable: true }
      );
    }
  };
  useEffect(() => {
    getScheduledReminders();
  }, [isFocused]);

  useEffect(() => {
    // optimizeBatterySettings();
    createTables(tableEnum.waterIntake);
    createTables(tableEnum.standupWalkReminder);
    createTables(tableEnum.exerciseReminder);
    createTables(tableEnum.exerciseFrequency);
    createTables(tableEnum.medicineIntake);
    createTables(tableEnum.medicineIntakeFrequency);
    createTables(tableEnum.reminderNotification);
    createChanelId();
  }, []);
  const deleteScheduledReminder = async () => {
    await notifee.cancelAllNotifications();

    deleteFromTables(tableEnum.exerciseReminder);
    deleteFromTables(tableEnum.exerciseFrequency);
    deleteFromTables(tableEnum.reminderNotification);
    deleteFromTables(tableEnum.standupWalkReminder);
    deleteFromTables(tableEnum.medicineIntake);
    deleteFromTables(tableEnum.medicineIntakeFrequency);
    deleteFromTables(tableEnum.waterIntake);
    // deleteTable(tableEnum.medicineIntake);
  };
  return (
    <View style={styles.main}>
      <HeaderInnerPage
        title="Healthy Push Reminder"
        showCloseButton={false}
        onPressBack={() => {
          if (auth?.isLoggedIn) {
            opinatDecode(auth?.profile?.vasHealthSubscriberId, () => {});
          }
          navigation.navigate("BottomNavigator", {
            screen: "360Health",
          });
        }}
      />
      {false && (
        <>
          <Button
            title="Get reminders"
            onPress={async () => {
              const res = await notifee.getTriggerNotifications("scheduled");
            }}
          ></Button>
          <Button
            title="Delete reminders"
            onPress={() => {
              deleteScheduledReminder();
            }}
          ></Button>
          <Button
            title="Get table data"
            onPress={async () => {
              const reminderNotification = await selectTables(
                tableEnum.reminderNotification
              );
            }}
          ></Button>
        </>
      )}
      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 10 }}
        data={reminderList}
        // ListHeaderComponent={() => <Text>123</Text>}
        refreshControl={
          <RefreshControl
            testID="healthyPushReminder-refresh-control"
            refreshing={false}
            onRefresh={() => {
              checkNotificationAndTable(
                auauth?.th?.profile?.userName || "9869576947"
              );
            }}
          ></RefreshControl>
        }
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <ReminderCard
            title={item.title}
            icon={item.icon}
            description={item.description}
            onPress={() => navigation.navigate(item.onPress)}
            reminderData={reminderData[`${item?.label}`]}
            label={item?.label}
          />
        )}
      />
    </View>
  );
};
export default HealthyPushReminderList;
