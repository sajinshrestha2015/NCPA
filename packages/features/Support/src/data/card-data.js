import { faq, findus } from "../../assets";

export const cards = [
  {
    title: "Need help?",
    description:
      "Send us a message if you have any queries, feedback or complaints.",
    footer: "Write to us",
    icon: faq,
    navigateTo: "WriteToUs",
  },
  {
    title: "Find Us",
    description: "Visit our nearest MetLife branch.",
    footer: "View our MetLife branches and contact details",
    icon: findus,
    navigateTo: "OfficeAddress",
  },
];
