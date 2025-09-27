import React from "react";
import { Text } from "react-native";
import { Onboarding1, Onboarding2, Onboarding3 } from "../../../assets";

export const PhysicalDoctorData = [
  {
    source: Onboarding1,
    title: "Visit A Doctor",
    contentTitle: "Book an in-office visit to the doctor",
    description:
      "Skip the wait times at the clinic and get a physical and thorough consultation with the doctor.",
  },
  {
    source: Onboarding2,
    title: "Visit A Doctor",
    contentTitle: "Get a physical examination to understand your condition",
    description:
      "Discuss any ongoing pain or symptoms you’re experiencing or any other health concerns you might have.",
  },
  {
    source: Onboarding3,
    title: "Visit A Doctor",
    contentTitle: "Receive confirmation of appointment within 2 business days",
    description: (
      <Text>
        The doctor’s office will call to confirm your appointment within{" "}
        <Text style={{ fontWeight: "bold" }}>2 business days.</Text>
      </Text>
    ),
  },
];
