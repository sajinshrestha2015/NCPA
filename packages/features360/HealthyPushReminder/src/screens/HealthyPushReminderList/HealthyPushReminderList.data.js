import { Air, Drop, Fitness, Medicine, Walking } from "../../../assets";

export const reminderList = [
  {
    icon: Fitness,
    title: "Exercise Reminder",
    description: "Receive a workout reminder to help you stay\nmotivated",
    onPress: "ExerciseReminder",
    label: "exercise",
  },
  {
    icon: Walking,
    title: "Stand Up & Walk Reminder",
    description:
      "Receive a stand up and walk reminder to keep you\nactive all day.",
    onPress: "WalkReminder",
    label: "standupWalk",
  },
  {
    icon: Drop,
    title: "Drink Water Reminder & Tracker",
    description:
      "Receive a drink water reminder and track water\nintake to maintain general health wellbeing.",
    onPress: "DrinkWaterReminder",
    label: "drinkWater",
  },
  {
    icon: Medicine,
    title: "Medicine Reminder & Tracker",
    description:
      "Receive a medicine intake reminder to help control\nyour health conditions.",
    onPress: "MedicineReminder",
    label: "medicineIntake",
  },
  // {
  //   icon: Air,
  //   title: "Air Quality Reminder",
  //   description:
  //     "Get notified on air quality level daily based on your current or preferred region.",
  //   onPress: "",
  // },
];
