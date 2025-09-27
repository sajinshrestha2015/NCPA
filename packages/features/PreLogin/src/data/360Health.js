import { health360, healthRisk, teleDoctor } from "../../assets/image";

export const health360Data = {
  catalogue: "360 Health",
  product: [
    {
      id: 1,
      title1: "Health Risk",
      title2: "Assessment",
      description: "Keep an eye on your health everyday.",
      cardImage: healthRisk,
      linkText: "Take assessment",
      route: "BinahLanding",
    },
    {
      id: 2,
      title1: "What is",
      title2: "360Health?",
      description: "Learn how we protect and make live healthier.",
      cardImage: health360,
      linkText: "Learn more",
      route: "Health360Details",
    },
    {
      id: 3,
      title1: "Tele-Doctor",
      title2: "Consultation",
      description: "Speak to a general physician from home.",
      cardImage: teleDoctor,
      linkText: "Book Now",
      route: "TeleDoctorStack",
    },
  ],
};

export const PremiumHolderCards = {
  catalogue: "360 Health",
  product: [
    {
      id: 1,
      title1: "Health Risk",
      title2: "Assessment",
      description: "Keep an eye on your health everyday.",
      cardImage: healthRisk,
      linkText: "Take assessment",
      route: "BinahStepOne",
    },
    {
      id: 2,
      title1: "What is",
      title2: "360Health?",
      description: "Learn how we protect and make live healthier.",
      cardImage: health360,
      linkText: "Learn more",
      route: "Health360Details",
    },
  ],
};
