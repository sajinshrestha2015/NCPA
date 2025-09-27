import {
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
  deleteAllNotificationsOnLogout,
} from "../dateHelper";
import {
  removePrevAndSetNewReminders,
  checkNotificationAndTable,
  setCategories,
  daysAbbr,
  deleteOldData,
  drinkWaterTakenReminderFunction,
} from "../notificationHelper";
// 10.52 | 0 | 3.03 | 10.52;

describe(" test cases", () => {
  test("test function removePrevAndSetNewReminders", () => {
    removePrevAndSetNewReminders("9866429659");
  });
  test("test function checkNotificationAndTable", () => {
    checkNotificationAndTable();
  });
  test("test function setCategories", () => {
    setCategories();
  });
  //   test("test function deleteAllNotificationsOnLogout", () => {
  //     deleteAllNotificationsOnLogout();
  //   });
  test("test function daysAbbr", () => {
    daysAbbr();
  });
  test("test function deleteOldData", () => {
    deleteOldData();
  });
  test("test function drinkWaterTakenReminderFunction", () => {
    drinkWaterTakenReminderFunction("1");
  });
  test("test function createChanelId", () => {
    createChanelId();
  });
  test("test function getDatesBetween", () => {
    getDatesBetween();
  });
  test("test function triggerScheduleLocalReminder", () => {
    triggerScheduleLocalReminder();
  });
  //   test("test function getDatesBetweenWithTimeDuration", () => {
  //     getDatesBetweenWithTimeDuration();
  //   });
  test("test function generateRandomNumber", () => {
    generateRandomNumber();
  });
  test("test function getDaysOfWeekAfter", () => {
    getDaysOfWeekAfter();
  });
  test("test function getDatesByWeekday", () => {
    getDatesByWeekday();
  });
  test("test function getInBetweenDatesWithEndDate", () => {
    getInBetweenDatesWithEndDate();
  });
  //   test("test function getInBetweenDatesWithoutEndDate", () => {
  //     getInBetweenDatesWithoutEndDate();
  //   });
  test("test function triggerCancelLocalReminder", () => {
    triggerCancelLocalReminder(["1"]);
  });
  test("test function getWeekDateRange", () => {
    getWeekDateRange(1, 2020, 2);
  });
  test("test function getTheDates", () => {
    getTheDates(2023, 2, 2);
  });
  test("test function checkPermission", () => {
    checkPermission();
  });
});
