import {
  coverDps,
  coverEndowment,
  coverEpp,
  coverLifecare,
  coverLifeshield,
  coverSbaa,
} from "../assets/images";
import {
  earn,
  education,
  heartConnect,
  homeloan,
  pay,
  protectGeneral,
} from "../assets/icons";
import { EPP } from "../../InsurancePlans/assets";

export const data = [
  {
    title: "LifeCare",
    description:
      "Pay for the cost of treatment & care of diagnosed disease, amount paid as soon as diagnosis confirmed.",
    image: coverLifecare,
    icon: heartConnect,
    url: "https://www.metlife.com.np/en/health/health-insurance/lifecare/",
  },
  {
    title: "Life Shield",
    description: "Coverage for accidents and medical expenses.",
    image: coverLifeshield,
    icon: protectGeneral,
    url: "https://www.metlife.com.np/en/health/accident-insurance/lifeshield/",
  },
  {
    title: "My Child's Education Protection Plan",
    description: "Dual Coverage Plan",
    icon: education,
    image: EPP,
    url: "https://www.metlife.com.np/en/family-future/education/mychilds-education-protection-plan/",
  },
  {
    title: "Future Care DPS",
    description:
      "Provides reasonable returns as well as protection to you & your family against uncertainties.",
    image: coverDps,
    icon: homeloan,
    url: "https://www.metlife.com.np/en/family-future/savings-and-investment/future-care-dps/",
  },
  {
    title: "Endowment Plan",
    description: "Maturity Benefits at the end of the policy term.",
    image: coverEndowment,
    icon: earn,
    url: "https://www.metlife.com.np/en/family-future/savings-and-investment/endowment-plan/",
  },
  {
    title: `Subhabishya Beema\nAajeewan Aaya`,
    description:
      "Choose the age at which you wish to begin receiving the monthly income for your retirement needs.",
    image: coverSbaa,
    icon: pay,
    url: "https://www.metlife.com.np/en/family-future/retirement/subhabisya-beema/",
  },
];
