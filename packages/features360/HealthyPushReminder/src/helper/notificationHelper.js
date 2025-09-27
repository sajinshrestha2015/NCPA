import moment from "moment";

import {
  database as db,
  deleteFromTables,
  insertIntoTables,
} from "../options/sqliteDatabase";
import { isEmpty } from "lodash";
import {
  updateReminderNotificationIDTable,
  selectAllReminderNotificationAlreadyScheduled,
  selectReminderNotificationToBeScheduled,
  selectTables,
  updateTables,
  tableEnum,
} from "../options/sqliteDatabase";

import {
  generateRandomNumber,
  triggerCancelLocalReminder,
  triggerScheduleLocalReminder,
} from "./dateHelper";

import { deviceReminderLimit, reminderEnum } from "./constant";
import Toast from "react-native-toast-message";
import notifee from "@notifee/react-native";
import { isArray } from "lodash";
import { navigationRef } from "@metlife-one-nepal/app";
export const daysAbbr = (durations = []) => {
  if (isArray(durations)) {
    if (durations.length > 0) {
      let data = durations.map((item, index) => {
        if (item === "Thursday") {
          return item.substring(0, 5);
        }

        return `${item
          .substring(0, 3)
          .slice(0, 1)
          .toUpperCase()}${item.substring(1, 3)}`;
      });
      let duration = data.join(", ");
      return `Custom:${" " + duration}`;
    }
    return ``;
  } else {
    if (durations === "Thursday") {
      return durations.substring(0, 5);
    }

    return `${durations
      .substring(0, 3)
      .slice(0, 1)
      .toUpperCase()}${durations.substring(1, 3)}`;
  }
};
/**
 *
 * @param {string} username a username whose data should be updated to notifcationid null in the notification-reminder table
 */
const deleteAllNotificationsOnLogout = async (username) => {
  try {
    const response = await selectAllReminderNotificationAlreadyScheduled(
      username
    );

    if (Array.isArray(response) && response.length > 0) {
      triggerCancelLocalReminder(
        response.map((localNotifi) => localNotifi?.notification_id)
      );
    }

    await updateTables(
      { notification_id: "" },
      { user_id: username },
      tableEnum.reminderNotification
    );

    return "Successfully deleted notifications for logged out user";
  } catch (err) {
    throw err;
  }
};

const getRepeatType = (type) => {
  switch (type) {
    case "single":
      return undefined;
    default:
      return type;
  }
};

const getSingleQuote = async (quote_type) => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        `SELECT * FROM ${tableEnum.reminderQuotes} WHERE is_previous = ? AND quote_type = ? LIMIT ?`,
        [0, quote_type, 1],
        (tx, results) => {
          const len = results.rows.length;
          if (len > 0) {
            // Get the first row and its quote
            const quote = results.rows.item(0).quote_desc;

            db.transaction((tx) => {
              // Update the quote status to false
              tx.executeSql(
                `UPDATE ${tableEnum.reminderQuotes} SET is_previous = ? WHERE id = ?`,
                [1, results.rows.item(0).id],
                (tx, resultsUpdate) => {
                  if (resultsUpdate.rowsAffected > 0) {
                    resolve(quote);
                    // __DEV__ && console.log("inside update", resultsUpdate);
                  } else {
                    // __DEV__ && console.log("No row updated.");
                  }
                },
                (error) => {
                  reject(error);
                }
              );
            });
          } else {
            db.transaction((tx) => {
              // Reset all quote statuses to true
              tx.executeSql(
                "UPDATE reminder_quotes SET is_previous = ? WHERE quote_type = ?",
                [0, quote_type],
                async (tx, results) => {
                  if (results.rowsAffected > 0) {
                    // __DEV__ && console.log("after update all", results);

                    resolve(await getSingleQuote(quote_type));
                  } else {
                    // __DEV__ && console.log("No row foiund");
                  }
                },
                (error) => {
                  reject(error);
                }
              );
            });
          }
        },
        (error) => {
          reject(error);
        }
      );
    });
  });
};

/**
 *
 * @param {string} type "drink-water", "medicine-intake"
 * @returns "drink-water" or undefined
 */
const getCategoryForIOS = (type) => {
  switch (type) {
    case reminderEnum.drinkwater:
      return reminderEnum.drinkwater;
    case reminderEnum.medicineIntake:
      return reminderEnum.medicineIntake;
    default:
      return undefined;
  }
};

/**
 *
 * @param {string} type "drink-water", "medicine-intake"
 * @returns ["Mark as taken", "View Water Intake Tracker", "Dismiss"] or undefined
 */
const getActionsForAndroid = (type) => {
  switch (type) {
    case reminderEnum.drinkwater:
      return ["Mark as taken", "View Water Intake Tracker", "Dismiss"];
    case reminderEnum.medicineIntake:
      return [
        "Mark as taken",
        "Mark as skipped",
        "View Medicine Tracker",
        "Dismiss",
      ];
    default:
      return undefined;
  }
};

/**
 *
 * @param {string} username "9876543123"
 * @param {integer} limit
 * @param {boolean} isNotificationOpened case 1: isNotificationOpened (true) => delete all previously set reminder and schedule fresh reminders -- case 2: isNotificationOpened (false) => trigger reminders left to be scheduled with reference to the limit
 * @returns
 */
const removePrevAndSetNewReminders = async (
  username,
  limit = deviceReminderLimit,
  isNotificationOpened = false
) => {
  try {
    // __DEV__ && console.log("removePrevAndSetNewReminders", "kadshfjakdshfasd", 1);
    /**
     * Cancelling all notification of 360H starts
     */
    // if (!isNotificationOpened) {
    // (CANCELLING NOTI) select already scheduled reminders by user id to delete previously set reminders
    // const scheduledNotification =
    //   await selectAllReminderNotificationAlreadyScheduled(false);
    // __DEV__ && console.log(
    //   scheduledNotification,
    //   "scheduledNotificationscheduledNotification"
    // );
    //   if (
    //     Array.isArray(scheduledNotification) &&
    //     scheduledNotification.length > 0
    //   ) {
    //     triggerCancelLocalReminder(
    //       scheduledNotification?.map(
    //         (localnotifi) => localnotifi?.notification_id
    //       )
    //     );
    // #Due to issue in the above code decided to cancelAllLocalNotifications and now in future if there is any other local notification used this function might clear those notifications
    await notifee.cancelAllNotifications();
    await setCategories();

    // __DEV__ && console.log("removePrevAndSetNewReminders", "kadshfjakdshfasd", 2);
    // Update notifcation-id to null for all the data in the table
    await updateTables(
      { notification_id: "" },
      // { user_id: username },
      false,
      tableEnum.reminderNotification
    );
    // }
    // }
    /**
     * Cancelling all notification of 360H ends
     */
    // (SCHEDULE NOTI) select 1st set notifications ordered by date to schedule notification
    const toBeScheduledNotification =
      await selectReminderNotificationToBeScheduled({
        username,
        limit,
      });
    // __DEV__ && console.log("toBeScheduledNotification", toBeScheduledNotification);
    // __DEV__ && console.log("removePrevAndSetNewReminders", "kadshfjakdshfasd", 4);
    if (
      Array.isArray(toBeScheduledNotification) &&
      toBeScheduledNotification.length > 0
    ) {
      let newArrayNotificationId = [];

      for (const list of toBeScheduledNotification) {
        // Removed because slowing down in android due to 495 notification limit and loop run everytime getting data from Quote table
        // const randomQuote = await getSingleQuote(
        //   `${list?.reminder_type}-reminder`
        // );

        const randomNotify = `${generateRandomNumber()}`;

        // newArrayNotificationId.push({
        //   ...list,
        //   randomNotifyId,
        // });

        const dateToRemind = moment(list?.date_time).toDate();
        const notificationID = await triggerScheduleLocalReminder(
          notificationID,
          `${list?.reminder_type}-reminder-id`,
          list?.reminder_type === reminderEnum.medicineIntake
            ? list?.description
            : list?.randomQuotes || "",
          dateToRemind,
          getRepeatType(list?.reminder_repeat),
          {
            healthyPushReminder: true,
            reminder: list?.reminder_type,
            notification_id: randomNotify,
            reminder_id: list?.reminder_id,
            user_id: list?.user_id,
            reminder_repeat: list?.reminder_repeat,
            reminder_notifi_id: list?.id,
          },
          getCategoryForIOS(list?.reminder_type),
          getActionsForAndroid(list?.reminder_type)
        );
        newArrayNotificationId.push({
          ...list,
          randomNotifyId: notificationID,
        });
      }
      // __DEV__ && console.log(newArrayNotificationId);
      await updateReminderNotificationIDTable(
        newArrayNotificationId,
        username,
        () => {
          checkNotificationAndTable(username);
        }
      );
    }
    // __DEV__ && console.log("removePrevAndSetNewReminders", "kadshfjakdshfasd", 5);
    // __DEV__ && console.log("success");

    return "Successfully set reminders";
  } catch (err) {
    // __DEV__ && console.log("removePrevAndSetNewReminders errors", err);
    throw err;
  }
};

export const deleteOldData = async (cb = () => {}) => {
  const data = await deleteFromTables(tableEnum.reminderNotification, {
    ["strftime('%Y', date_time)"]: "strftime('%Y', 'now', '-1 year')",
  });
  // __DEV__ && console.log("Old Data Status - ", data);
  if (data == "No data to delete.") {
    cb();
    return false;
  } else {
    cb();
    return true;
  }
};

export const drinkWaterTakenReminderFunction = (
  notification,
  cb = () => {}
) => {
  try {
    // __DEV__ && console.log("notificationnotification", notification);
    const username = isEmpty(
      notification?.user_id ?? notification?.data?.user_id
    )
      ? null
      : notification?.user_id ?? notification?.data?.user_id;
    insertIntoTables(
      {
        date_time: moment().format("YYYY-MM-DD HH:mm:ss"),
        description: "",
        notification_id: isEmpty(
          notification?.notification_id ?? notification?.data?.notification_id
        )
          ? null
          : notification?.notification_id ??
            notification?.data?.notification_id,
        reminder_id: isEmpty(
          notification?.reminder_id ?? notification?.data?.reminder_id
        )
          ? null
          : notification?.reminder_id ?? notification?.data?.reminder_id,
        reminder_repeat: isEmpty(
          notification?.reminder_repeat ?? notification?.data?.reminder_repeat
        )
          ? null
          : notification?.reminder_repeat ??
            notification?.data?.reminder_repeat,
        reminder_type: "drink-water",
        user_id: username,
        reminder_status: "taken",
        is_enabled: 1,
      },
      tableEnum.reminderNotification
    ).then(async (v) => {
      // get the record from the water intake table like goals and remind me even if goal in accomplish for the user
      const response = await selectTables(tableEnum.waterIntake, false, {
        user_id: username,
      });
      // __DEV__ && console.log(response, "Water Intake");
      if (!isEmpty(response)) {
        const waterIntake = response[0];
        if (waterIntake?.remind_even_if == false) {
          // get all the records of today of the user
          const drinkWaterReminderData = await selectTables(
            tableEnum.reminderNotification,
            false,
            {
              user_id: username,
              "DATE(date_time)": moment().format("YYYY-MM-DD"),
            }
          );

          // count the taken data from drinkWaterReminderData
          const taken = drinkWaterReminderData.reduce((prev, data) => {
            if (data?.reminder_status == "taken") {
              return prev + 1;
            } else {
              return prev;
            }
          }, 0);
          if (taken >= waterIntake?.goal) {
            //get list of all notification that will trigger later for drinkwater for that user
            const UpcommingDrinkWaterReminder = drinkWaterReminderData.filter(
              (v) => v?.reminder_status != "taken"
            );
            // remove all the notification from that data
            UpcommingDrinkWaterReminder.map((v) => {
              updateTables(
                {
                  ...v,
                  notification_id: null,
                },
                {
                  notification_id: v?.notification_id,
                  user_id: username,
                },
                tableEnum.reminderNotification
              ).then(async (k) => {
                if (v?.notification_id) {
                  await notifee.cancelAllNotifications([v?.notification_id]);
                }
                // checkNotificationAndTable(username);
              });
            });
          } else {
            // checkNotificationAndTable(username);
          }
        } else {
          // checkNotificationAndTable(username);
        }
      }
      // Toast.show({text1: 'Successfully Recorded'});
      cb();
    });
  } catch (e) {
    // __DEV__ && console.log("Error drinkwatertakereminderfunction", e);
  }
};
export function createUniqueArrayWithoutSeconds(timestamps) {
  const uniqueArray = [];

  timestamps.forEach((timestamp) => {
    const dateWithoutSeconds = new Date(timestamp);
    dateWithoutSeconds.setMilliseconds(0);
    dateWithoutSeconds.setUTCSeconds(0);
    const formattedTimestamp = dateWithoutSeconds.toISOString();
    // __DEV__ && console.log(
    //   uniqueArray,
    //   formattedTimestamp,
    //   "formattedTimestampformattedTimestamp"
    // );
    if (!uniqueArray.includes(formattedTimestamp)) {
      uniqueArray.push(formattedTimestamp);
    }
  });

  return uniqueArray;
}
const checkNotificationAndTable = (username) => {
  // selectTables(tableEnum.reminderNotification, false, {
  //   user_id: username,
  // }).then((newData) => {
  //   // __DEV__ && console.log(
  //   //   "reminderTable12",
  //   //   newData.filter((v) => v?.notification_id != "")
  //   // );
  // });
  // selectTables(tableEnum.waterIntake, false).then((newData) => {
  //   // __DEV__ && console.log("waterIntakeTable12", newData);
  // });
};
const drinkwateractions = [
  {
    id: "taken",
    title: "Mark as taken",
    pressAction: { id: "taken" },
  },
  {
    id: "view",
    title: "View Water Intake Tracker",
    pressAction: {
      id: "view",
      launchActivity: "default",
    },
    foreground: true,
  },
  {
    id: "dismiss",
    title: "Dismiss",
    pressAction: { id: "dismiss" },
  },
];
const medicineintakeactions = [
  {
    id: "taken",
    title: "Mark as taken",
    pressAction: { id: "taken" },
  },
  {
    id: "skipped",
    title: "Mark as skipped",
    pressAction: { id: "skipped" },
  },
  {
    id: "view",
    title: "View Medicine Tracker",
    pressAction: {
      id: "view",
      launchActivity: "default",
    },
    foreground: true,
  },
  {
    id: "dismiss",
    title: "Dismiss",
    pressAction: { id: "dismiss" },
  },
];
async function setCategories() {
  try {
    await notifee.setNotificationCategories([
      {
        id: reminderEnum.drinkwater,
        actions: drinkwateractions,
      },
      {
        id: reminderEnum.medicineIntake,
        actions: medicineintakeactions,
      },
    ]);
  } catch (e) {
    // __DEV__ && console.log("error ", e);
  }
}

export {
  deleteAllNotificationsOnLogout,
  removePrevAndSetNewReminders,
  checkNotificationAndTable,
  setCategories,
  drinkwateractions,
  medicineintakeactions,
};
