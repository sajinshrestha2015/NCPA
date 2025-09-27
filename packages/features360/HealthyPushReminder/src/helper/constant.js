import { Platform } from "react-native";

const deviceReminderLimit = Platform?.OS === "ios" ? 64 : 64;
// const deviceReminderLimit = 60;

const weekday = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

const weekend = ["Saturday", "Sunday"];

const reminderEnum = {
  exercise: "exercise",
  standupandwalk: "standup-walk",
  drinkwater: "drink-water",
  medicineIntake: "medicine-intake",
};

const reminderChannelTypes = [
  reminderEnum.exercise,
  reminderEnum.standupandwalk,
  reminderEnum.medicineIntake,
  reminderEnum.drinkwater,
];

export {
  deviceReminderLimit,
  reminderEnum,
  weekday,
  weekend,
  reminderChannelTypes,
};
