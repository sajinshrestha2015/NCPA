import {
  education,
  protectgeneral,
  heartconnect,
  homeloan,
  pay,
  earn,
  mortgage,
  lifestyle,
  recup,
  threePP,
  endowment,
  EPP,
  futurecare,
  lifecare,
  lifeshield,
  SBAA,
  detailendowment,
  detailepp,
  detailfuture,
  detaillifecare,
  detaillifeshield,
  detailsbaa,
  detailthreepp,
  MTG,
  detailmtg,
  mtgicon,
} from "../../assets";

export const insuranceData = {
  catalogue: "Insurance Plans",
  product: [
    {
      id: 1,
      name: "LifeCare",
      description:
        "Pay for the cost of treatment & care of diagnosed disease, amount paid as soon as diagnosis confirmed.",
      icon: heartconnect,
      cardimage: lifecare,
      link: "https://www.metlife.com.np/en/health/health-insurance/lifecare/",
      category: "health",
      detailimage: detaillifecare,
      detaildescription:
        "LifeCare Term Insurance Plan is carefully designed to cater to prospects from different walks of life with flexible policy term, competitive premiums and financial coverage against eventualities which have high incident",
      summarycard: [
        {
          id: 1,
          icon: pay,
          description:
            "Cost of treatment & care of diagonsed disease, amount paid as soon as disagnosis confirmed",
        },
        {
          id: 2,
          icon: recup,
          description: "Recuperation aid",
        },
        {
          id: 3,
          icon: earn,
          description:
            "Replace any lost income due to decreasing ability to earn",
        },
        {
          id: 4,
          icon: lifestyle,
          description: "Fund for a change lifestyle",
        },
        {
          id: 5,
          icon: mortgage,
          description:
            "Installments for your mortgage or personal loan until you are back to work",
        },
      ],
      route: "LifeCare",
    },
    {
      id: 2,
      name: "Life Shield",
      description: "Coverage for accidents and medical expenses.",
      icon: protectgeneral,
      cardimage: lifeshield,
      link: "https://www.metlife.com.np/en/health/accident-insurance/lifeshield/",
      category: "health",
      options: [
        {
          title: "Life Shield - Lump Sum Package",
          description:
            "With lump sum benefits in case of Natural Death, Accidental Death, Dismemberment & Permanent Total Disability lump sum payment, Accidental Medical Reimbursement, In Hospital–Accident, Accidental Weekly Indemnity.",
        },
        {
          title: "Life Shield - Life Time Income Package",
          description:
            "With benefits Natural Death and per month benefit in case of Accidental Death, Dismemberment & Permanent Total Disability",
        },
        {
          title: "Life Shield - Combined Package",
          description:
            "With benefits in case of Natural Death ,Accidental Death, Dismemberment  & Permanent Total Disability  lump sum payment  and monthly payment , Accidental Medical Reimbursement, In Hospital –Accident , Accidental Weekly Indemnity",
        },
        {
          title:
            "Life Shield - Accident & Sickness In - Hospital Income Package",
          description:
            "With benefits in case of Natural Death, Accidental Death, Dismemberment & Permanent Total Disability lump sum payment, Accidental Medical Reimbursement Accident & Sickness In Hospital Income, Accident & Sickness In Hospital surgical expenses",
        },
      ],
      detailimage: detaillifeshield,
      detaildescription:
        "LifeShield features a range of protection packages so that you can select the ideal combination for your needs. There are various options in our Accident & Health Insurance Plan “Life Shield”, you can choose to get the ideal combination of benefits for you and your family. The Policy can be issued to ages 18-59. Our coverage is 24 hours, 365 days, and worldwide.",
      summarycard: [
        {
          id: 1,
          icon: pay,
          description:
            "Cost of treatment & care of diagonsed disease, amount paid as soon as disagnosis confirmed",
        },
        {
          id: 2,
          icon: recup,
          description: "Recuperation aid",
        },
        {
          id: 3,
          icon: earn,
          description:
            "Replace any lost income due to decreasing ability to earn",
        },
        {
          id: 4,
          icon: lifestyle,
          description: "Fund for a change lifestyle",
        },
        {
          id: 5,
          icon: mortgage,
          description:
            "Installments for your mortgage or personal loan until you are back to work",
        },
      ],
      riders: [
        {
          title: "Accidental Weekly Income (AWI)",
          description:
            "Other injuries may prevent you from going to work. We recognize this and will replace part of this loss income with a cash compensation for your temporary disability.",
        },
        {
          title:
            "Accident & Sickness In-Hospital Surgical Expenses (A & S In-Hospital Surgical Expenses)",
          description:
            "Some Injuries & Sickness at Hospital requires surgical procedure. This benefit provides cash compensation for surgical expenses as per surgical schedule.",
        },
      ],
      route: "LifeShield",
    },
    {
      id: 3,
      name: "My Child's Education Protection Plan",
      description: "Dual Coverage Plan",
      icon: education,
      cardimage: EPP,
      link: "https://www.metlife.com.np/en/family-future/education/mychilds-education-protection-plan/",
      category: "education",
      detailimage: detailepp,
      detaildescription:
        "LifeCare Term Insurance Plan is carefully designed to cater to prospects from different walks of life with flexible policy term, competitive premiums and financial coverage against eventualities which have high incident",
      summarycard: [
        {
          id: 1,
          icon: pay,
          description:
            "Cost of treatment & care of diagonsed disease, amount paid as soon as disagnosis confirmed",
        },
        {
          id: 2,
          icon: recup,
          description: "Recuperation aid",
        },
        {
          id: 3,
          icon: earn,
          description:
            "Replace any lost income due to decreasing ability to earn",
        },
        {
          id: 4,
          icon: lifestyle,
          description: "Fund for a change lifestyle",
        },
        {
          id: 5,
          icon: mortgage,
          description:
            "Installments for your mortgage or personal loan until you are back to work",
        },
      ],
      route: "EPP",
    },
    {
      id: 4,
      name: "Future Care DPS",
      description:
        "Provides reasonable returns as well as protection to you & your family against uncertainties",
      icon: homeloan,
      cardimage: futurecare,
      link: "https://www.metlife.com.np/en/family-future/savings-and-investment/future-care-dps/",
      category: "savings",
      detailimage: detailfuture,
      detaildescription:
        "LifeCare Term Insurance Plan is carefully designed to cater to prospects from different walks of life with flexible policy term, competitive premiums and financial coverage against eventualities which have high incident",
      summarycard: [
        {
          id: 1,
          icon: pay,
          description:
            "Cost of treatment & care of diagonsed disease, amount paid as soon as disagnosis confirmed",
        },
        {
          id: 2,
          icon: recup,
          description: "Recuperation aid",
        },
        {
          id: 3,
          icon: earn,
          description:
            "Replace any lost income due to decreasing ability to earn",
        },
        {
          id: 4,
          icon: lifestyle,
          description: "Fund for a change lifestyle",
        },
        {
          id: 5,
          icon: mortgage,
          description:
            "Installments for your mortgage or personal loan until you are back to work",
        },
      ],
      route: "DPS",
    },
    {
      id: 5,
      name: "Endowment Plan",
      description: "Maturity Benefits at the end of the policy term",
      icon: homeloan,
      cardimage: endowment,
      link: "https://www.metlife.com.np/en/family-future/savings-and-investment/endowment-plan/",
      category: "savings",
      detailimage: detailendowment,
      detaildescription:
        "LifeCare Term Insurance Plan is carefully designed to cater to prospects from different walks of life with flexible policy term, competitive premiums and financial coverage against eventualities which have high incident",
      summarycard: [
        {
          id: 1,
          icon: pay,
          description:
            "Cost of treatment & care of diagonsed disease, amount paid as soon as disagnosis confirmed",
        },
        {
          id: 2,
          icon: recup,
          description: "Recuperation aid",
        },
        {
          id: 3,
          icon: earn,
          description:
            "Replace any lost income due to decreasing ability to earn",
        },
        {
          id: 4,
          icon: lifestyle,
          description: "Fund for a change lifestyle",
        },
        {
          id: 5,
          icon: mortgage,
          description:
            "Installments for your mortgage or personal loan until you are back to work",
        },
      ],
      route: "Endowment",
    },
    {
      id: 7,
      name: "Subhabishya Beema Aajeewan Aaya",
      description:
        "Choose the age at which you wish to begin receiving the monthly income for your retirement needs",
      icon: pay,
      cardimage: SBAA,
      link: "https://www.metlife.com.np/en/family-future/retirement/subhabisya-beema/",
      category: "retirement",
      options: [
        {
          title: "Life Time Monthly Income",
          description:
            "You will start receiving Life Time Monthly Income after completion of premium-paying phase during your retirement. The Monthly Income will be guaranteed for 20 years and thereafter continue as a Life Time Income up to age 100. The amount of the Monthly Income will be determined at the time of implementing the option at the end of premium-paying phase using annuity factor determined by the Company on the basis of prevailing interest and mortality rates at that time.",
        },
        {
          title: "Twenty years Guaranteed Monthly Income",
          description:
            "You will receive monthly income guaranteed for twenty years alone. It does not continue for whole life and Monthly Income will be paid for twenty years only. The amount of the Monthly Income will be determined at the time of implementing the option at the end of premium-paying phase using annuity factor determined by the Company on the basis of prevailing interest and mortality rates at that time.",
        },
        {
          title:
            "Leave the Principal Amount with the company to earn Annual Cash Coupons",
          description:
            "You can leave the Principal Amount (Face Amount plus Accrued Bonuses less any indebtedness to the policy) with the company to earn income in the form of annual cash coupons. The rate of coupons will be offered by the company at the beginning of each policy year depending on investment income. Payment of annual cash coupons will commence with effect from the policy anniversary immediately following the completion of the premium-paying phase and continue until insured attains age 100, or until death, whichever is earlier. You will have the option to leave the coupons with the Company to accumulate at interest. The rate of interest will be determined each year depending on investment income. On survival to age 100, you will receive the Principal Amount plus the accumulated value of the coupons. The annual coupon is not guaranteed. You will also have the option to surrender the Policy at any time after the premium-paying phase and get the Principal Amount plus any Coupon left with the Company to accumulate. The Annual Cash Coupon will stop upon payment of the Principal Amount.",
        },
        {
          title:
            "Receive 50% of Principal Amount and leave 50% to earn Annual Cash Coupons",
          description:
            "You will receive 50% of Principal Amount in lump sum at the end of premium-paying phase and will receive income in the form of annual cash coupons on remaining 50% of Principal Amount. The rate of coupons will be offered by the company at the beginning of each policy year depending on investment income. Payment of annual cash coupons will commence with effect from the policy anniversary immediately following the completion of the premium-paying phase and continue until insured attains age 100, or until death, whichever is earlier. You will have the option to leave the coupons with the Company to accumulate at interest. The rate of interest will be determined each year depending on investment income. On survival to age 100, you will receive the Principal Amount plus the accumulated value of the coupons. The annual coupon is not guaranteed. You will also have the option to surrender the Policy at any time after the premium-paying phase and get the Principal Amount plus any coupon left with the Company to accumulate. The Annual Cash Coupon will stop upon payment of the Principal Amount.",
        },
        {
          title: "Receive the Principal Amount in Lump Sum",
          description:
            "You will receive the Principal Amount, less any indebtedness, in lump sum at the end of the premium-paying phase. Such payment will terminate the Policy contract and the Company shall be free from all its obligations under the Policy. For the coverage of additional benefits following riders can be added: ADB, WP, PA and LTI Life Time Monthly Income Rider (LTI): In case of Accidental Death or Permanent Disability due to accident it provides Life Time Monthly Income with a minimum guarantee of 20 years. It can be taken by insured of age 18 -59 years with the coverage of Life Time Monthly Income of minimum Rs 1500 or 1 % of Face Amount.",
        },
      ],
      detailimage: detailsbaa,
      detaildescription:
        "Determine the age you want Subhabishya Beema Aajeewan Aaya to start providing you with the Monthly Income to meet your financial needs during your retirement. Accordingly, you may select the Premium Pay Term of 10 or 15 or 20 or 25 or 30 years and the required premium affordable to you for the selected term.",
      summarycard: [
        {
          id: 1,
          icon: pay,
          description:
            "Cost of treatment & care of diagonsed disease, amount paid as soon as disagnosis confirmed",
        },
        {
          id: 2,
          icon: recup,
          description: "Recuperation aid",
        },
        {
          id: 3,
          icon: earn,
          description:
            "Replace any lost income due to decreasing ability to earn",
        },
        {
          id: 4,
          icon: lifestyle,
          description: "Fund for a change lifestyle",
        },
        {
          id: 5,
          icon: mortgage,
          description:
            "Installments for your mortgage or personal loan until you are back to work",
        },
      ],
      riders: [
        {
          title: "Personal Accident Coverage Rider (PA)",
          description:
            "Benefit that covers accidental death, dismemberment and Permanent total disability equivalent to Coverage",
          hasInput: true,
          canEdit: false,
          value: "PA105",
        },
        {
          title: "Accidental Death Benefit (ADB)",
          description:
            "Benefit that covers an additional sum in the event of death of insured due to accident",
          hasInput: true,
          canEdit: false,
          value: "ADB12",
        },
        {
          title: "Life Time Income",
          description:
            "Lifetime monthly income with a 20-year minimum guarantee.",
          hasInput: true,
          canEdit: true,
          value: "LTI05",
        },
        {
          title: "Waiver of Premium Ride (WP)",
          description:
            "Benefit that covers Waiver of Premium in case of parent's permanent disability due to sickness or accident",
          hasInput: false,
          canEdit: false,
          value: "WP005",
        },
      ],
      route: "SBAA",
    },
    {
      id: 8,
      name: "Midterm Growth Plan",
      description:
        "Continued protection with partial payment at Midterm along with Doubling up of coverage.",
      icon: mtgicon,
      cardimage: MTG,
      link: "https://www.metlife.com.np/en/family-future/savings-and-investment/midterm-growth-plan/",
      category: "savings",
      options: [
        {
          title: "Lorem ipsum dolor sit amet",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        },
        {
          title: "Lorem ipsum dolor sit amet, ",
          description:
            "You will receive monthly income guaranteed for twenty years alone. It does not continue for whole life and Monthly Income will be paid for twenty years only. The amount of the Monthly Income will be determined at the time of implementing the option at the end of premium-paying phase using annuity factor determined by the Company on the basis of prevailing interest and mortality rates at that time.",
        },
        {
          title: "Lorem ipsum dolor sit amet, Lorem ipsum dolor sit amet, ",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        },
        {
          title: "Lorem ipsum dolor sit amet, Lorem ipsum dolor sit amet, ",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        },
        {
          title: "Lorem ipsum dolor sit amet, ",
          description:
            "YLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        },
      ],
      detailimage: detailmtg,
      detaildescription:
        "DLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum..",
      summarycard: [
        {
          id: 1,
          icon: pay,
          description:
            "Lorem ipsum dolor sit amet, Lorem ipsum dolor sit amet, ",
        },
        {
          id: 2,
          icon: recup,
          description: "Lorem ipsum dolor sit amet, ",
        },
        {
          id: 3,
          icon: earn,
          description: "Lorem ipsum dolor sit amet, ",
        },
        {
          id: 4,
          icon: lifestyle,
          description:
            "Lorem ipsum dolor sit amet, Lorem ipsum dolor sit amet, ",
        },
        {
          id: 5,
          icon: mortgage,
          description:
            "ILorem ipsum dolor sit amet, Lorem ipsum dolor sit amet, Lorem ipsum dolor sit amet, ",
        },
      ],
      riders: [
        {
          title: "Lorem ipsum dolor sit amet, ",
          description:
            "Lorem ipsum dolor sit amet, Lorem ipsum dolor sit amet, Lorem ipsum dolor sit amet, e",
          hasInput: true,
          canEdit: false,
          value: "PA105",
        },
      ],
      route: "SBAA",
    },
  ],
};
