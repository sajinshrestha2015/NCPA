import Config from "react-native-config";

export const ENUMS = {
  GENDER: {
    MALE: "1",
    FEMALE: "2",
  },
  MODE_OF_PREMIUM_PAYMENT: {
    MONTHLY: "Monthly",
    QUARTERLY: "Quarterly",
    SEMI_ANNUALLY: "Semi-Annually",
    ANNUALLY: "Annually",
    SINGLE_PREMIUM: "Single-Premium",
  },
  PLAN_NAME: {
    LIFECARE: {
      NAME: "LifeCare",
      RIDERS: [
        {
          TYPE_CODE: "GeneralCI",
          NAME: "LifeCare Brave",
          DESCRIPTION:
            "Provides coverage against 14 dreaded diseases mentioned below along with loss of life.",
        },
        {
          TYPE_CODE: "FemaleCI",
          NAME: "LifeCare Beautiful",
          DESCRIPTION:
            "Provides coverage against diagnosis of the 9 listed female-specific dreaded diseases along with loss of life.",
        },
      ],
    },
    LIFESHIELD: {
      NAME: "LifeShield",
      RIDERS: [
        {
          TYPE_CODE: "097AH0001",
          NAME: "Accidental Weekly Income (AWI)",
          DESCRIPTION:
            "Other injuries may prevent you from going to work. We recognize this and will replace part of this loss income with a cash compensation for your temporary disability.",
        },
        {
          TYPE_CODE: "077AH0001",
          NAME: "Accident & Sickness In-Hospital Surgical Expenses (A & S In-Hospital Surgical Expenses)",
          DESCRIPTION:
            "Some Injuries & Sickness at Hospital requires surgical procedure. This benefit provides cash compensation for surgical expenses as per surgical schedule.",
        },
      ],
    },
    FUTURECARE: {
      NAME: "FutureCare",
      RIDERS: [
        {
          TYPE_CODE: "CriticalIllness",
          NAME: "Critical Illness",
          DESCRIPTION: "Provides Coverage against 7 Critical diseases.",
        },
        {
          TYPE_CODE: "FamilyProtection",
          NAME: "Family Protection",
          DESCRIPTION:
            "Provides Waiver of Premium in case of Permanent & Total Disability due to accident or sickness.",
        },
      ],
    },
    EPP: {
      NAME: "EPP",
      RIDERS: [
        {
          TYPE_CODE: "PersonalAccident",
          NAME: "Personal Accident",
          DESCRIPTION:
            "Benefit that covers accidental death, dismemberment and Permanent total disability equivalent to Coverage",
        },
        {
          TYPE_CODE: "DisabilityProtection",
          NAME: "Disability Protection",
          DESCRIPTION:
            "Benefit that covers Waiver of Premium in case of parent's permanent disability due to sickness or accident",
        },
      ],
    },
    SBAA: {
      NAME: "SBAA",
      RIDERS: [
        {
          NAME: "Personal Accident Coverage Rider (PA)",
          DESCRIPTION:
            "Benefit that covers accidental death, dismemberment and Permanent total disability equivalent to Coverage",

          TYPE_CODE: "PersonalAccident",
        },
        {
          NAME: "Accidental Death Benefit (ADB)",
          DESCRIPTION:
            "Benefit that covers an additional sum in the event of death of insured due to accident",
          TYPE_CODE: "AccidentDeathBenefit",
        },
        {
          NAME: "Life Time Income",
          DESCRIPTION:
            "When Injury results in loss of life, dismemberment, permanent total disability of the Insured within 365 days from the date of the accident, the rider will pay Monthly Benefit for lifetime, guaranteed for 20 years",
          TYPE_CODE: "ADD_PTD_LTI",
        },
        {
          NAME: "Waiver of Premium Ride (WP)",
          DESCRIPTION:
            "Benefit that covers Waiver of Premium in case of parent's permanent disability due to sickness or accident",
          TYPE_CODE: "WaiverOfPremium",
        },
      ],
    },
    ENDOWMENT: {
      NAME: "ENDOWMENT",
      RIDERS: [
        {
          NAME: "Personal Accident Coverage Rider (PA)",
          DESCRIPTION:
            "Benefit that covers accidental death, dismemberment and Permanent total disability equivalent to Coverage",

          TYPE_CODE: "PersonalAccident",
        },
        {
          NAME: "Accidental Death Benefit (ADB)",
          DESCRIPTION:
            "Benefit that covers an additional sum in the event of death of insured due to accident",
          TYPE_CODE: "AccidentDeathBenefit",
        },
        {
          NAME: "Life Time Income",
          DESCRIPTION:
            "When Injury results in loss of life, dismemberment, permanent total disability of the Insured within 365 days from the date of the accident, the rider will pay Monthly Benefit for lifetime, guaranteed for 20 years",
          TYPE_CODE: "ADD_PTD_LTI",
        },
        {
          NAME: "Waiver of Premium Ride (WP)",
          DESCRIPTION:
            "Benefit that covers Waiver of Premium in case of parent's permanent disability due to sickness or accident",
          TYPE_CODE: "WaiverOfPremium",
        },
      ],
    },
  },
  TYPE_CODE: {
    LIFECARE: {
      LIFECARE: "LossOfLife",
      BRAVE: "GeneralCI",
      BEAUTIFUL: "FemaleCI",
    },
    LIFESHIELD: {
      LIFESHIELD: "069AH0000",
      AD_LUMPSUM: "015AH0003",
      AD_LIFETIME: "078AH0001",
      AMR: "096AH0001",
      IH_A: "061AH0001",
      IH_S: "061AH0002",
      AWI: "097AH0001",
      IH_SURGICAL: "077AH0001",
    },
    FUTURECARE: {
      FUTURECARE: "FutureCare",
      CRITICAL_ILLNESS: "CriticalIllness",
      FAMILY_PROTECTION: "FamilyProtection",
    },
    EPP: {
      EPP: "EPP",
      PERSONAL_ACCIDENT: "PersonalAccident",
      DISABILITY_PROTECTION: "DisabilityProtection",
      ACCIDENTAL_DEATH_BENEFIT: "AccidentalDeath",
      INSURED: "Insured",
    },
    SBAA: {
      SBAA: "SBAA",
      PERSONAL_ACCIDENT: "PersonalAccident",
      ACCIDENTAL_DEATH_BENEFIT: "AccidentDeathBenefit",
      LIFETIME_INCOME: "ADD_PTD_LTI",
      WAIVER_RIDER: "WaiverOfPremium",
    },
    ENDOWMENT: {
      ENDOWMENT: "ENDOWMENT",
      PERSONAL_ACCIDENT: "PersonalAccident",
      ACCIDENTAL_DEATH_BENEFIT: "AccidentDeathBenefit",
      WAIVER_RIDER: "WaiverOfPremium",
      INSURED: "Insured",
    },
  },
  API: {
    PREMIUM_CALCULATOR:
      Config.API_URL + `/premium-calculator/v1/premium-calculation`,
  },
};
