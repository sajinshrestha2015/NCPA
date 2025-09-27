import {
  agent,
  ambulance,
  calculator,
  faq,
  iconMedic,
  medic,
  moneyRs,
  memberCard,
  metlife,
  pay,
  phone,
} from "../../assets/icons";

export const shortcuts = [
  {
    title: "At-home Medical Test",
    source: iconMedic,
    navigate: "HomeTestingStack",
  },
  {
    title: "Visit a Doctor",
    source: medic,
    navigate: "PhysicalDoctor",
  },
  {
    title: "Ambulance Service",
    source: ambulance,
    navigate: "AmbulanceServices",
  },
  {
    title: "My Life Card",
    source: memberCard,
    navigate: "MyLifeCardEntry",
  },
  {
    title: "Premium Calculator",
    source: calculator,
    navigate: "PremiumLanding",
  },
  {
    title: "Become an Agent",
    source: agent,
    navigate: "BecomeAgent",
  },
  {
    title: "Write to Us",
    source: faq,
    navigate: "WriteToUs",
  },
  {
    title: "About MetLife",
    source: metlife,
    navigate: "AboutMetLife",
  },
];

export const policyHolderShortcuts = [
  {
    title: "At-home Medical Test",
    source: iconMedic,
    navigate: "HomeTestingStack",
  },
  {
    title: "Visit a Doctor",
    source: medic,
    navigate: "PhysicalDoctor",
  },
  {
    title: "Ambulance Service",
    source: ambulance,
    navigate: "AmbulanceServices",
  },
  {
    title: "My Life Card",
    source: memberCard,
    navigate: "MyLifeCardEntry",
  },
  {
    title: "Premium Calculator",
    source: calculator,
    navigate: "PremiumLanding",
  },
  {
    title: "Premium Payment",
    source: moneyRs,
    navigate: "PremiumPaymentList",
  },
  {
    title: "Become an Agent",
    source: agent,
    navigate: "BecomeAgent",
  },
  {
    title: "Write to Us",
    source: faq,
    navigate: "WriteToUs",
  },
];

export const PremiumHolderShortcuts = [
  {
    title: "At-home Medical Test",
    source: iconMedic,
    navigate: "HomeTestingStack",
  },
  {
    title: "Tele-Doctor Consultation",
    source: phone,
    navigate: "TeleDoctorStack",
  },
  {
    title: "Visit a Doctor",
    source: medic,
    navigate: "PhysicalDoctor",
  },
  {
    title: "Ambulance Service",
    source: ambulance,
    navigate: "AmbulanceServices",
  },
  {
    title: "My Life Card",
    source: memberCard,
    navigate: "MyLifeCardEntry",
  },
  {
    title: "Premium Payment",
    source: moneyRs,
    navigate: "PremiumPaymentList",
  },
  {
    title: "Become an Agent",
    source: agent,
    navigate: "BecomeAgent",
  },
  {
    title: "Write to Us",
    source: faq,
    navigate: "WriteToUs",
  },
];

export const HelpfulResourceData = [
  {
    title: "Premium Calculator",
    description: "Estimate your annual premium based on the coverage you need.",
    footerText: "Start Calculate",
    route: "PremiumLanding",
    icon: calculator,
  },
  {
    title: "Become An Agent",
    description:
      "Grow your career and make a positive impact on people’s lives.",
    footerText: "Apply now",
    route: "BecomeAgent",
    icon: agent,
  },
  {
    title: "About MetLife",
    description: "Learn how we help our customer to achieve their life goals.",
    footerText: "Learn more",
    route: "AboutMetLife",
    icon: metlife,
  },
];
