import { family, health360, specific } from "../src/assets";

export const HRAData = {
  catalogue: "360 Health",
  product: [
    {
      id: 1,
      title1: "Health Care Plans for",
      title2: "You and Your Family",
      description: "",
      cardImage: family,
      linkText: "Learn More",
      route: "InsurancePlans",
    },
    {
      id: 2,
      title1: "A New Healthcare",
      title2: "Solution and Experience",
      description: "",
      cardImage: health360,
      linkText: "Learn More",
      route: "360Health",
    },
    {
      id: 3,
      title1: "Looking for a Specific",
      title2: "Product?",
      description: "",
      cardImage: specific,
      linkText: "Get in Touch",
      route: "InsurancePlans",
    },
  ],
};

// export const PremiumHolderCards = {
//   catalogue: "360 Health",
//   product: [
//     {
//       id: 1,
//       title1: "Health Risk",
//       title2: "Assessment",
//       description: "Keep an eye on your health everyday.",
//       cardImage: healthRisk,
//       linkText: "Take assessment",
//       route: "HealthRisk",
//     },
//     {
//       id: 2,
//       title1: "What is",
//       title2: "360Health?",
//       description: "Learn how we protect and make live healthier.",
//       cardImage: health360,
//       linkText: "Learn more",
//       route: "Health360",
//     },
//   ],
// };
