import {
  checkPermission,
  createChanelId,
  generateRandomNumber,
  generateTimeArrayForInterval,
  getDatesBetween,
  getDatesBetweenWithTimeDuration,
  getDatesByWeekday,
  getDaysOfWeekAfter,
  getInBetweenDatesWithEndDate,
  getInBetweenDatesWithoutEndDate,
  getTheDates,
  getWeekDateRange,
  triggerCancelLocalReminder,
  triggerScheduleLocalReminder,
} from "../../../helper";
import createTables from "../createTables";
import { deleteFromTables, deleteTable } from "../deleteFromTable";
import selectTables, {
  selectAllReminderNotificationAlreadyScheduled,
  selectFromExerciseReminderJoinFrequency,
  selectFromMedicineIntakeReminderJoinFrequency,
  selectReminderNotificationAlreadyScheduled,
  selectReminderNotificationByUserIdNType,
  selectReminderNotificationToBeScheduled,
} from "../selectTables";
import updateTables, {
  setNotificationIdEmptyWhenDisabled,
  updateReminderNotificationIDTable,
} from "../updateTables";
import insertIntoTables, { bulkInsert } from "../insertIntoTables";
describe("createTables test cases", () => {
  test("createTables function", () => {
    createTables();
  });
  test("deleteFromTables function", () => {
    deleteFromTables();
    deleteTable();
  });
  test("selectTables function", () => {
    selectReminderNotificationToBeScheduled();
    selectReminderNotificationAlreadyScheduled();
    selectReminderNotificationByUserIdNType();
    selectAllReminderNotificationAlreadyScheduled();
    selectFromExerciseReminderJoinFrequency();
    selectFromMedicineIntakeReminderJoinFrequency();
  });
  test("updateTables function", () => {
    updateTables();
    updateReminderNotificationIDTable();
    setNotificationIdEmptyWhenDisabled();
  });
  test("insertIntoTables function", () => {
    insertIntoTables();
    bulkInsert();
  });

  test("datepicker functions", () => {
    createChanelId();
    getDatesBetween();
    triggerScheduleLocalReminder();
    // getDatesBetweenWithTimeDuration();
    generateRandomNumber();
    getDaysOfWeekAfter();
    getDatesByWeekday();
    // getInBetweenDatesWithEndDate();
    // getInBetweenDatesWithoutEndDate();
    triggerCancelLocalReminder([]);
    getWeekDateRange(2, 2, 2023);
    getTheDates(2023, 2, 2);
    checkPermission();
    generateTimeArrayForInterval();
  });
});
