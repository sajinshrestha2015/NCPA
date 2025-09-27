import { Onboarding1, Onboarding2, Onboarding3 } from "../../../assets";
import React from "react";
import { Text } from "react-native";
export const TeleDoctorData = [
  {
    source: Onboarding1,
    title: "General Doctor Tele-Consultation",
    contentTitle: "Speak to a general practitioner from home",
    description:
      "Tele-Consultation is now available at your convenience to offer instant access to quality care from home.",
  },
  {
    source: Onboarding2,
    title: "General Doctor Tele-Consultation",
    contentTitle: "Assess your overall health condition",
    description:
      "Assess your overall health with a phone call to the doctor, and get connected to a specialist if needed.",
  },
  {
    source: Onboarding3,
    title: "General Doctor Tele-Consultation",
    contentTitle: "Receive confirmation of appointment within 2 business days",
    description: (
      <Text>
        The doctor's office will call to confirm your appointment within{" "}
        <Text style={{ fontWeight: "bold" }}>2 business days.</Text>
      </Text>
    ),
  },
];
