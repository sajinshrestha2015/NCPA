import { Platform, Alert, Linking, IntentLauncher } from "react-native";
import moment from "moment";

import { reminderChannelTypes, reminderEnum } from "./constant";
import notifee, {
  TriggerType,
  RepeatFrequency,
  AndroidImportance,
  AndroidVisibility,
  AlarmType,
  AndroidCategory,
} from "@notifee/react-native";
import { drinkwateractions, medicineintakeactions } from "./notificationHelper";
import { notification } from "@metlife-one/header/assets";
const generateRandomNumber = () => {
  return Math.floor(Math.random() * Math.pow(2, 32));
};

const createChanelId = async () => {
  await notifee.createChannel({
    id: `${`exercise`}-reminder-id`,
    name: `${`exercise`} reminder`,
    sound: "default",
    vibration: true,
    bypassDnd: false,
    alarmManager: {
      allowWhileIdle: true,
    },
    description: "All exercise reminders",
    importance: AndroidImportance.HIGH,
    visibility: AndroidVisibility.PUBLIC,
  });
  await notifee.createChannel({
    id: `${`standup-walk`}-reminder-id`,
    name: `${`standup-walk`} reminder`,
    sound: "default",
    vibration: true,
    bypassDnd: false,
    alarmManager: {
      allowWhileIdle: true,
    },
    description: "All stand up and walk reminders",
    importance: AndroidImportance.HIGH,
    visibility: AndroidVisibility.PUBLIC,
  });
  await notifee.createChannel({
    id: `${`drink-water`}-reminder-id`,
    name: `${`drink-water`} reminder`,
    sound: "default",
    vibration: true,
    bypassDnd: false,
    alarmManager: {
      allowWhileIdle: true,
    },
    description: "All drink water reminders",
    importance: AndroidImportance.HIGH,
    visibility: AndroidVisibility.PUBLIC,
  });
  await notifee.createChannel({
    id: `${`medicine-intake`}-reminder-id`,
    name: `${`medicine-intake`} reminder`,
    sound: "default",
    vibration: true,
    bypassDnd: true,
    alarmManager: {
      allowWhileIdle: true,
    },
    description: "All medicine intake reminders",
    importance: AndroidImportance.HIGH,
    visibility: AndroidVisibility.PUBLIC,
  });
};

const getDatesBetween = (
  startDate = new Date(),
  endDate = new Date(),
  hrs = "5",
  mins = "23",
  days = []
) => {
  let dates = [];
  for (
    let currentDate = startDate;
    currentDate <= endDate;
    currentDate.setDate(currentDate.getDate() + 1)
  ) {
    let newDateOnSpecificTime = new Date(currentDate);
    if (
      hrs !== undefined &&
      hrs !== null &&
      mins !== undefined &&
      mins !== null
    ) {
      newDateOnSpecificTime.setHours(hrs);
      newDateOnSpecificTime.setMinutes(mins);
      newDateOnSpecificTime.setSeconds(0);
      newDateOnSpecificTime.setMilliseconds(0);
    }

    if (newDateOnSpecificTime > new Date()) {
      const formattedDate = moment(newDateOnSpecificTime).format(
        "YYYY-MM-DD HH:mm:ss"
      );

      if (Array.isArray(days) && days.length > 0) {
        const reminderDay = moment(newDateOnSpecificTime).format("dddd");

        if (days.includes(reminderDay)) {
          dates.push(formattedDate);
        }
      } else {
        dates.push(formattedDate);
      }
    }
  }

  return dates;
};
const reminderEnumGetTitle = (data) => {
  switch (data) {
    case reminderEnum.drinkwater:
      return "Drink water reminder";
    case reminderEnum.exercise:
      return "Exercise reminder";
    case reminderEnum.medicineIntake:
      return "Medicine intake reminder";
    case reminderEnum.standupandwalk:
      return "Stand up and walk reminder";
    default:
      return "";
  }
};
const triggerScheduleLocalReminder = async (
  id = "1",
  channelId = "1",
  message = "msg",
  date = new Date(),
  repeatType = "week",
  reminderType = {},
  category = undefined,
  actions = undefined
) => {
  const date1 = date;
  date1.setSeconds(0);

  const weeklyTriggerSetDate = new Date();
  weeklyTriggerSetDate.setDate(weeklyTriggerSetDate.getDate() + 7);
  // __DEV__ && console.log(
  //   "date1 > weeklyTriggerSetDate",
  //   date1 > weeklyTriggerSetDate,
  //   "date1",
  //   date1,
  //   "weeklyTriggerSetDate",
  //   weeklyTriggerSetDate
  // );
  // Create a time-based trigger
  // const repeatFrequency =
  //   reminderType?.reminder == reminderEnum.medicineIntake
  //     ? {}
  //     : repeatType == "day"
  //     ? { repeatFrequency: RepeatFrequency.DAILY }
  //     : repeatType == "week"
  //     ? date1 > weeklyTriggerSetDate
  //       ? {}
  //       : { repeatFrequency: RepeatFrequency.WEEKLY }
  //     : {};

  const repeatFrequency = {};

  const trigger = {
    type: TriggerType.TIMESTAMP,
    alarmManager: {
      allowWhileIdle: true,
      type: AlarmType.SET_ALARM_CLOCK,
    },
    timestamp: date1.getTime(), // fire at 11:10am (10 minutes before meeting)
    ...repeatFrequency,
  };
  const reminder_id =
    reminderType?.reminder_id == null
      ? {}
      : { reminder_id: reminderType?.reminder_id?.toString() };
  const notifcation = await notifee.createTriggerNotification(
    {
      title: "MetLife - " + reminderEnumGetTitle(reminderType?.reminder),
      body: message,
      data: {
        id: id.toString(),
        channelId: channelId.toString(),
        message: message.toString(),
        date: date1.toString(),
        allowWhileIdle: "true",
        // repeatType: repeatType.toString(),
        repeatTime: "1",
        user_id: reminderType?.user_id,
        notification_id: reminderType?.notification_id,
        ...reminder_id,

        reminder: reminderType?.reminder,
        reminder_notifi_id: reminderType?.reminder_notifi_id,
        // reminder_repeat: reminderType?.reminder_repeat,
        userInfo: reminderType,
      },
      android: {
        channelId: `${reminderType?.reminder}-reminder-id`,
        actions:
          reminderType?.reminder == reminderEnum.drinkwater
            ? drinkwateractions
            : reminderType?.reminder == reminderEnum.medicineIntake
            ? medicineintakeactions
            : undefined,
        pressAction: {
          id: "default-" + id.toString(),
          launchActivity: "default",
        },
        category: AndroidCategory.REMINDER,
      },
      ios: {
        categoryId: reminderType?.reminder,
      },
    },
    trigger
  );
  // __DEV__ && console.log(notifcation, "notifcationnotifcation");
  // euJap2Lg4D2y6T2fyi3v – "notifcationnotifcation"
  return notifcation;
};

/**
 *
 * @param {string} startTime '10:23'
 * @param {string} endTime '14:59'
 * @param {integer} interval 1 (in hours)
 * @returns ['10:23','11:23','12:23','13:23','14:23']
 * @author Rahul Shakya
 */
export function generateTimeArrayForInterval(
  startTime,
  endTime,
  interval = "1"
) {
  var start = moment("1970-01-01 " + startTime, "YYYY-MM-DD HH:mm:ss").toDate();
  var end = moment("1970-01-01 " + endTime, "YYYY-MM-DD HH:mm:ss").toDate();

  var result = [];
  var current = start;

  while (current <= end) {
    var hour = current.getHours().toString().padStart(2, "0");
    var minute = current.getMinutes().toString().padStart(2, "0");
    var timeString = hour + ":" + minute;
    result.push(timeString);
    const test = current.getHours() + parseInt(interval != "0" ? interval : 1);
    current.setHours(test);
  }

  return result;
}

/**
 *
 * @param {date object} startDate
 * @param {date object || null} endDate
 * @param {integer} interval Eg: 1
 * @param {array} days Eg: ["Monday", "Tuesday"]
 * @param {date object} startTime
 * @param {date object} endTime
 * @returns
 */
const getDatesBetweenWithTimeDuration = (
  startDate = "2023-03-24",
  endDate = "2023-03-29",
  interval = 1,
  days = [],
  startTime = "5:30",
  endTime = "10:30"
) => {
  let datesArray = [];

  let hasIntervalCompleted = true;

  let fromDate = new Date(startDate);
  fromDate.setHours(startTime.getHours());
  fromDate.setMinutes(startTime.getMinutes());

  let toDate;
  if (endDate !== null) {
    toDate = new Date(endDate);
    toDate.setHours(endTime.getHours());
    toDate.setMinutes(endTime.getMinutes());
  } else {
    toDate = new Date(startDate);
    toDate.setDate(startDate.getDate() + 6);
    toDate.setHours(endTime.getHours());
    toDate.setMinutes(endTime.getMinutes());
  }

  for (
    let currentDate = new Date(fromDate);
    currentDate <= toDate;
    currentDate.setDate(currentDate.getDate() + 1)
  ) {
    let toTime = new Date(currentDate);
    toTime.setHours(endTime.getHours());
    toTime.setMinutes(endTime.getMinutes());

    for (
      let fromTime = new Date(currentDate);
      fromTime <= toTime;
      fromTime.setHours(fromTime.getHours() + interval)
    ) {
      if (Array.isArray(days) && days.length > 0) {
        if (days.includes(moment(fromTime).format("dddd"))) {
          datesArray.push(moment(fromTime).format("YYYY-MM-DD HH:mm:ss"));
        }
      } else {
        if (hasIntervalCompleted) {
          datesArray.push(moment(fromTime).format("YYYY-MM-DD HH:mm:ss"));
        }
      }
    }
    if (days.length === 0 && endDate === null) {
      hasIntervalCompleted = false;
    }
  }

  return datesArray;
};

const getDaysOfWeekAfter = (dateStr = "2023-02-02", daysOfWeek = []) => {
  const selectedDays = [];
  const startDate = moment(dateStr).toDate();

  // Iterate over the next 7 days after the start date
  for (let i = 0; i <= 6; i++) {
    const currentDate = new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000);
    // Check if the current day is in the specified days of the week
    const dayOfWeek = moment(currentDate).format("dddd");
    if (daysOfWeek.includes(dayOfWeek)) {
      selectedDays.push(currentDate);
    }
  }

  return selectedDays;
};

/**
 *
 * @param {string} startDate '2023-03-22'
 * @param {string} endDate '2023-04-05'
 * @param {Array} schedule [{day: 'Sunday', time:['10:30','11:30']}]
 * @returns []
 * @author Rahul Shakya
 */
function getDatesByWeekday(
  startDate = "2023-03-22",
  endDate = "2023-04-05",
  schedule = []
) {
  const weekdays = schedule.map((v) => v.day);
  const weekdayNums = {
    Sunday: 0,
    Monday: 1,
    Tuesday: 2,
    Wednesday: 3,
    Thursday: 4,
    Friday: 5,
    Saturday: 6,
  };

  const dates = [];
  let currentDate = new Date(startDate);
  if (endDate != null) {
    while (currentDate <= moment(endDate).toDate()) {
      let day = Object.keys(weekdayNums)[currentDate.getDay()];
      if (weekdays.includes(day)) {
        const selected = schedule.filter(function (v) {
          return v.day == day;
        });

        const times = selected[0].time;

        for (const t of times) {
          let datetimeVal = null;
          if (moment(t).isValid()) {
            datetimeVal = moment(
              moment(new Date(currentDate)).format("YYYY-MM-DD") +
                " " +
                moment(t).format("HH:mm"),
              "YYYY-MM-DD HH:mm"
            );
          } else {
            datetimeVal = moment(
              moment(new Date(currentDate)).format("YYYY-MM-DD") + " " + t,
              "YYYY-MM-DD HH:mm"
            );
          }

          if (datetimeVal.unix() > moment().unix()) {
            dates.push(datetimeVal.format("YYYY-MM-DD HH:mm:ss"));
          }
        }
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }
  } else {
    let currentDate = startDate > new Date() ? startDate : new Date();
    let endingDate = new Date();
    endingDate = endingDate.setDate(currentDate.getDate() + 6);
    currentDate = startDate > new Date() ? startDate : new Date();

    while (currentDate <= endingDate) {
      let day = Object.keys(weekdayNums)[currentDate.getDay()];
      if (weekdays.includes(day)) {
        const selected = schedule.filter(function (v) {
          return v.day == day;
        });

        const times = selected[0].time;

        for (const t of times) {
          let datetimeVal = null;
          if (moment(t).isValid()) {
            datetimeVal = moment(
              moment(new Date(currentDate)).format("YYYY-MM-DD") +
                " " +
                moment(t).format("HH:mm"),
              "YYYY-MM-DD HH:mm"
            );
          } else {
            datetimeVal = moment(
              moment(new Date(currentDate)).format("YYYY-MM-DD") + " " + t,
              "YYYY-MM-DD HH:mm"
            );
          }

          if (datetimeVal.unix() > moment().unix()) {
            dates.push(datetimeVal.format("YYYY-MM-DD HH:mm:ss"));
          }
        }
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }
  }
  return dates;
}

const getInBetweenDatesWithEndDate = (
  objData = { endDate: new Date(), startDate: new Date(), time: [] },
  reminderDays = []
) => {
  const { endDate, startDate, time } = objData;

  let allDates = [];

  Array.isArray(time) &&
    time.map((rt) => {
      let parsedTime = typeof rt === "string" ? moment(rt).toDate() : rt;

      const inbetweenDates = getDatesBetween(
        moment(startDate).toDate(),
        moment(endDate).toDate(),
        parsedTime.getHours(),
        parsedTime.getMinutes(),
        reminderDays
      );

      allDates.push(inbetweenDates);
    });

  return allDates.flat(1);
};

const getInBetweenDatesWithoutEndDate = (
  reminderData = { startDate: new Date(), time: new Date() },
  days = 1
) => {
  const { startDate, time } = reminderData;
  let newArray = [];

  const selectedDays = getDaysOfWeekAfter(startDate, days);

  if (selectedDays?.length > 0) {
    selectedDays.map((item) => {
      time.map((tm) => {
        let parsedTime = typeof tm === "string" ? moment(tm).toDate() : tm;

        let specificDayTime = new Date(item);

        specificDayTime.setHours(parsedTime.getHours());
        specificDayTime.setMinutes(parsedTime.getMinutes());

        newArray.push(moment(specificDayTime).format("YYYY-MM-DD HH:mm:ss"));
      });
    });
  } else {
    Array.isArray(time) &&
      time.map((tm) => {
        let parsedTime = typeof tm === "string" ? moment(tm).toDate() : tm;

        let startingDate = moment(startDate).toDate();
        startingDate.setHours(parsedTime.getHours());
        startingDate.setMinutes(parsedTime.getMinutes());

        newArray.push(moment(startingDate).format("YYYY-MM-DD HH:mm:ss"));
      });
  }

  return newArray;
};

const triggerCancelLocalReminder = (notification) => {
  const promiseAll = notification.map(async (id) => {
    return await notifee.cancelAllNotifications([id]);
  });
  Promise.all(promiseAll);
};
/**
 * This function takes a week number and a year as input and calculates the corresponding date range based on the specified logic.
 * @param {number} weekNumber The week number for which you want to calculate the date range.
 * @param {number} year The year in which the week falls.
 * @returns {string,string} object with the following properties {start, end} in date format YYYY-MM-DD
 */
const getWeekDateRange = (weekNumber, year, month) => {
  const startDate = new Date(year, month - 1, (weekNumber - 1) * 7 + 1);
  const endDate = new Date(year, month - 1, (weekNumber - 1) * 7 + 7);

  if (month === 3 && endDate.getMonth() === 2) {
    endDate.setDate(endDate.getDate() - 2);
  }

  return {
    start: startDate.toISOString().slice(0, 10),
    end: endDate.toISOString().slice(0, 10),
  };
};
const getDay = (weekAsPerMonth, year, month) => {
  if (weekAsPerMonth == 1) {
    return {
      start: 1,
      end: 7,
    };
  } else if (weekAsPerMonth == 2) {
    return {
      start: 8,
      end: 14,
    };
  } else if (weekAsPerMonth == 3) {
    return {
      start: 15,
      end: 21,
    };
  } else if (weekAsPerMonth == 4) {
    return {
      start: 22,
      end: 28,
    };
  } else if (weekAsPerMonth == 5) {
    return {
      start: 29,
      end: moment(`${year}-${month}`, "YYYY-M").daysInMonth(),
    };
  }
};
const getTheDates = (year, month, weekAsPerMonth) => {
  return {
    start: moment(
      year + "-" + month + "-" + getDay(weekAsPerMonth, year, month).start,
      "YYYY-MM-DD"
    ),
    end: moment(
      year + "-" + month + "-" + getDay(weekAsPerMonth, year, month).end,
      "YYYY-MM-DD"
    ),
  };
};

const checkPermission = async () => {
  // Check if the `localNotificationSchedule` function is accessible from `PshNotification` module
  requestPermission();
};

const requestPermission = async () => {
  try {
    const permissionData = await notifee.requestPermission();
    // const _permissionData = {
    //   android: { alarm: 1 },
    //   authorizationStatus: 1,
    //   ios: {
    //     alert: 1,
    //     announcement: 0,
    //     authorizationStatus: 1,
    //     badge: 1,
    //     carPlay: -1,
    //     criticalAlert: -1,
    //     inAppNotificationSettings: 0,
    //     lockScreen: 1,
    //     notificationCenter: 1,
    //     showPreviews: 1,
    //     sound: 1,
    //   },
    //   web: {},
    // };
    if (permissionData?.authorizationStatus == 1) {
    } else {
      manualChangePermission();
    }
  } catch (error) {
    // __DEV__ && console.log("Error requesting permission:", error);
  }
};

const manualChangePermission = () => {
  Alert.alert(
    "Permission Denied",
    "Please grant permission for notifications in the app settings.",
    [
      {
        text: "No",
        style: "cancel",
      },
      {
        text: "Yes",
        onPress: () => openAppSettings(),
      },
    ],
    { cancelable: false }
  );
};

const openAppSettings = () => {
  if (Platform.OS === "android") {
    Linking.openSettings();
  } else if (Platform.OS === "ios") {
    Linking.openURL(`app-settings:`).catch((error) => {
      // __DEV__ && console.log("Error opening application details settings: ", error);
    });
  }
};

export {
  createChanelId,
  getDatesBetween,
  triggerScheduleLocalReminder,
  getDatesBetweenWithTimeDuration,
  generateRandomNumber,
  getDaysOfWeekAfter,
  getDatesByWeekday,
  getInBetweenDatesWithEndDate,
  getInBetweenDatesWithoutEndDate,
  triggerCancelLocalReminder,
  getWeekDateRange,
  getTheDates,
  checkPermission,
};
