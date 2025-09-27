import { calculator, faq, claims, Protect, MoneyRs } from "../../assets";

export const IconsDataLogin = [
  {
    title: "Premium Payment",
    source: MoneyRs,
    navigate: "PremiumPaymentList",
  },
  {
    title: "Premium Calculator",
    source: calculator,
    navigate: "PremiumLanding",
  },
];
export const IconsDataPreLogin = [
  {
    title: "Premium Calculator",
    source: calculator,
    navigate: "PremiumLanding",
  },
  {
    title: "Contact Agent",
    source: faq,
    navigate: "ContactAnAgent",
    params: { from: "My Insurance" },
  },
];

export const HelpfulResourceData = [
  {
    title: "Our Insurance Plans",
    description:
      "Learn how to secure your family’s future and plan for the unexpected.",
    footerText: "Learn more",
    route: "InsurancePlans",
    icon: Protect,
  },
  {
    title: "Premium Calculator",
    description: "Estimate your annual premium based on the coverage you need.",
    footerText: "Start calculate",
    route: "PremiumLanding",
    icon: calculator,
  },
];

export const HelpfulResourceN0N1 = [
  {
    title: "Premium Calculator",
    description: "Estimate your annual premium based on the coverage you need.",
    footerText: "Start calculate",
    route: "PremiumLanding",
    icon: calculator,
  },
];
