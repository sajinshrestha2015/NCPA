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
      description:
        "Provides coverage against 9 female-specific dreaded diseases",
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
      route: "DPS",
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
  ],
};

export const OccupationData = [
  {
    label: "Accountant",
    value: "Accountant",
    class: "A",
  },
  {
    label: "Actor/Actress",
    value: "Actor/Actress",
    class: "B",
  },
  {
    label: "Agent",
    value: "Agent",
    class: "A",
  },
  {
    label: "Air Transportation/Official",
    value: "Air Transportation/Official",
    class: "A",
  },
  {
    label: "Air Transportation/Technical",
    value: "Air Transportation/Technical",
    class: "C",
  },
  {
    label: "Architect",
    value: "Architect",
    class: "A",
  },
  {
    label: "Athlete",
    value: "Athlete",
    class: "C",
  },
  {
    label: "Banks/Official",
    value: "Banks/Official",
    class: "A",
  },
  {
    label: "Beautician",
    value: "Beautician",
    class: "B",
  },
  {
    label: "Broker",
    value: "Broker",
    class: "A",
  },
  {
    label: "Mechanic",
    value: "Mechanic",
    class: "C",
  },
  {
    label: "Carpenter",
    value: "Carpenter",
    class: "C",
  },
  {
    label: "Cashier",
    value: "Cashier",
    class: "A",
  },
  {
    label: "Cleaner",
    value: "Cleaner",
    class: "C",
  },
  {
    label: "Clerk",
    value: "Clerk",
    class: "A",
  },
  {
    label: "Coach Sport",
    value: "Coach Sport",
    class: "B",
  },
  {
    label: "Construction Labour",
    value: "Construction Labour",
    class: "C",
  },
  {
    label: "Consultant",
    value: "Consultant",
    class: "A",
  },
  {
    label: "Contractor",
    value: "Contractor",
    class: "B",
  },
  {
    label: "Cook",
    value: "Cook",
    class: "C",
  },
  {
    label: "Handicraft",
    value: "Handicraft",
    class: "B",
  },
  {
    label: "Crew Member",
    value: "Crew Member",
    class: "C",
  },
  {
    label: "Designer Fashion",
    value: "Designer Fashion",
    class: "A",
  },
  {
    label: "Designer Interior",
    value: "Designer Interior",
    class: "B",
  },
  {
    label: "Doctor",
    value: "Doctor",
    class: "B",
  },
  {
    label: "Driver Private",
    value: "Driver Private",
    class: "B",
  },
  {
    label: "Driver",
    value: "Driver",
    class: "C",
  },
  {
    label: "Electrician",
    value: "Electrician",
    class: "C",
  },
  {
    label: "Employee Office",
    value: "Employee Office",
    class: "A",
  },
  {
    label: "ENG Computer",
    value: "ENG Computer",
    class: "A",
  },
  {
    label: "Engineer",
    value: "Engineer",
    class: "B",
  },
  {
    label: "Farmer",
    value: "Farmer",
    class: "B",
  },
  {
    label: "Gardener",
    value: "Gardener",
    class: "B",
  },
  {
    label: "Goldsmith",
    value: "Goldsmith",
    class: "B",
  },
  {
    label: "Graphic Designer",
    value: "Graphic Designer",
    class: "A",
  },
  {
    label: "Guard/Security",
    value: "Guard/Security",
    class: "B",
  },
  {
    label: "Guide",
    value: "Guide",
    class: "C",
  },
  {
    label: "Housekeeper",
    value: "Housekeeper",
    class: "B",
  },
  {
    label: "Journalist",
    value: "Journalist",
    class: "B",
  },
  {
    label: "Landlord",
    value: "Landlord",
    class: "A",
  },
  {
    label: "Lawyer",
    value: "Lawyer",
    class: "A",
  },
  {
    label: "Housewife",
    value: "Housewife",
    class: "A",
  },
  {
    label: "Nurse",
    value: "Nurse",
    class: "B",
  },
  {
    label: "Office Boy",
    value: "Office Boy",
    class: "B",
  },
  {
    label: "Owner/Proprietor",
    value: "Owner/Proprietor",
    class: "A",
  },
  {
    label: "Painter",
    value: "Painter",
    class: "C",
  },
  {
    label: "Pharmacist",
    value: "Pharmacist",
    class: "A",
  },
  {
    label: "Photographer",
    value: "Photographer",
    class: "B",
  },
  {
    label: "Physiotherapist",
    value: "Physiotherapist",
    class: "B",
  },
  {
    label: "Plumber",
    value: "Plumber",
    class: "C",
  },
  {
    label: "Receptionist",
    value: "Receptionist",
    class: "A",
  },
  {
    label: "Salesman Store",
    value: "Salesman Store",
    class: "A",
  },
  {
    label: "Singer",
    value: "Singer",
    class: "B",
  },
  {
    label: "Storekeeper",
    value: "Storekeeper",
    class: "B",
  },
  {
    label: "Student",
    value: "Student",
    class: "A",
  },
  {
    label: "Supervisor",
    value: "Supervisor",
    class: "B",
  },
  {
    label: "Teacher",
    value: "Teacher",
    class: "A",
  },
  {
    label: "Waiter/Waitress",
    value: "Waiter/Waitress",
    class: "B",
  },
  {
    label: "Tailor",
    value: "Tailor",
    class: "B",
  },
  {
    label: "Marketing",
    value: "Marketing",
    class: "B",
  },
  {
    label: "Trekker",
    value: "Trekker",
    class: "D",
  },
];

export const LifeShieldPlans = [
  {
    label: "Lump Sum Package",
    value: "LSP01",
    benefitList: [
      "Natural Death (ND)",
      "Accidental Death, Dismemberment & Permanent Total Disability (AD, D & PTD)",
      "Accidental Medical Reimbursement (AMR)",
      "In Hospital-Accident (IH-A)",
    ],
    package: [
      {
        label: "Executive Plan 1",
        value: "LSPEP1",
        benefits: {
          ND: "40,000",
          AD: "200,000",
          AMR: "25,000",
          IH: "1,400",
        },
        riderVal: "1,400",
      },
      {
        label: "Executive Plan 2",
        value: "LSPEP2",
        benefits: {
          ND: "50,000",
          AD: "250,000",
          AMR: "30,000",
          IH: "2,100",
        },
        riderVal: "2,100",
      },
      {
        label: "Executive Plan 3",
        value: "LSPEP3",
        benefits: {
          ND: "75,000",
          AD: "375,000",
          AMR: "40,000",
          IH: "2,800",
        },
        riderVal: "2,800",
      },
      {
        label: "Executive Plan 4",
        value: "LSPEP4",
        benefits: {
          ND: "100,000",
          AD: "500,000",
          AMR: "50,000",
          IH: "3,500",
        },
        riderVal: "3,500",
      },
      {
        label: "Executive Gold Plan 1",
        value: "LSPEGP1",
        benefits: {
          ND: "150,000",
          AD: "750,000",
          AMR: "70,000",
          IH: "4,200",
        },
        riderVal: "4,200",
      },
      {
        label: "Executive Gold Plan 2",
        value: "LSPEGP2",
        benefits: {
          ND: "200,000",
          AD: "1,000,000",
          AMR: "100,000",
          IH: "10,000",
        },
        riderVal: "5,000",
      },
      {
        label: "Executive Gold Plan 3",
        value: "LSPEGP3",
        benefits: {
          ND: "200,000",
          AD: "1,000,000",
          AMR: "150,000",
          IH: "14,000",
        },
        riderVal: "5,000",
      },
      {
        label: "Executive Gold Plan 4",
        value: "LSPEGP4",
        benefits: {
          ND: "200,000",
          AD: "1,000,000",
          AMR: "200,000",
          IH: "21,000",
        },
        riderVal: "5,000",
      },
    ],
    riders: [
      {
        title: "Accidental Weekly Income (AWI)",
        description:
          "Other injuries may prevent you from going to work. We recognize this and will replace part of this loss income with a cash compensation for your temporary disability.",
        class: ["A", "B", "C"],
      },
    ],
  },
  {
    label: "Combined Package",
    value: "CP001",
    benefitList: [
      "Natural Death (ND)",
      "Accidental Death, Dismemberment & Permanent Total Disability (AD, D & PTD) - Lump Sum",
      "Accidental Death, Dismemberment & Permanent Total Disability (AD, D & PTD) - Life Time Income (per Month)",
      "Accidental Medical Reimbursement (AMR)",
      "In Hospital-Accident (IH-A)",
    ],
    package: [
      {
        label: "Executive Plan 1",
        value: "CPEP1",
        benefits: {
          ND: "20,000",
          AD: "100,000",
          ADLT: "2,000",
          AMR: "10,000",
          IH: "2,100",
        },
        riderVal: "1,400",
      },
      {
        label: "Executive Plan 2",
        value: "CPEP2",
        benefits: {
          ND: "30,000",
          AD: "150,000",
          ADLT: "3,000",
          AMR: "15,000",
          IH: "2,100",
        },
        riderVal: "2,100",
      },
      {
        label: "Executive Plan 3",
        value: "CPEP3",
        benefits: {
          ND: "40,000",
          AD: "200,000",
          ADLT: "4,000",
          AMR: "20,000",
          IH: "2,800",
        },
        riderVal: "2,800",
      },
      {
        label: "Executive Gold Plan 1",
        value: "CPEGP1",
        benefits: {
          ND: "50,000",
          AD: "250,000",
          ADLT: "5,000",
          AMR: "25,000",
          IH: "3,500",
        },
        riderVal: "3,500",
      },
      {
        label: "Executive Gold Plan 2",
        value: "CPEGP2",
        benefits: {
          ND: "75,000",
          AD: "375,000",
          ADLT: "7,500",
          AMR: "37,500",
          IH: "4,200",
        },
        riderVal: "4,200",
      },
      {
        label: "Executive Gold Plan 3",
        value: "CPEGP3",
        benefits: {
          ND: "100,000",
          AD: "500,000",
          ADLT: "10,000",
          AMR: "50,000",
          IH: "10,000",
        },
        riderVal: "5,000",
      },
    ],
    riders: [
      {
        title: "Accidental Weekly Income (AWI)",
        description:
          "Other injuries may prevent you from going to work. We recognize this and will replace part of this loss income with a cash compensation for your temporary disability.",
        class: ["A", "B", "C"],
      },
    ],
  },
  {
    label: "Accident and Sickness Package",
    value: "ASP01",
    benefitList: [
      "Natural Death (ND) - Lump Sum",
      "Accidental Death, Dismemberment & Permanent Total Disability (AD, D & PTD) - Lump Sum",
      "Accidental Medical Reimbursement (AMR) - per Accident",
      "In Hospital-Accident (IH-A & S) - per Week",
    ],
    package: [
      {
        label: "Executive Plan 1",
        value: "ASPEP1",
        benefits: {
          ND: "20,000",
          AD: "100,000",
          AMR: "10,000",
          IH: "3,000",
          IHS: "3,000",
        },
        riderVal: "30,000",
      },
      {
        label: "Executive Plan 2",
        value: "ASPEP2",
        benefits: {
          ND: "30,000",
          AD: "150,000",
          AMR: "15,000",
          IH: "4,000",
          IHS: "4,000",
        },
        riderVal: "35,000",
      },
      {
        label: "Executive Plan 3",
        value: "ASPEP3",
        benefits: {
          ND: "50,000",
          AD: "250,000",
          AMR: "25,000",
          IH: "5,000",
          IHS: "5,000",
        },
        riderVal: "40,000",
      },

      {
        label: "Executive Gold Plan 1",
        value: "ASPEP4",
        benefits: {
          ND: "75,000",
          AD: "375,000",
          AMR: "50,000",
          IH: "6,000",
          IHS: "6,000",
        },
        riderVal: "50,000",
      },
      {
        label: "Executive Gold Plan 2",
        value: "ASPEP5",
        benefits: {
          ND: "100,000",
          AD: "500,000",
          AMR: "75,000",
          IH: "7,500",
          IHS: "7,500",
        },
        riderVal: "75,000",
      },
      {
        label: "Executive Gold Plan 3",
        value: "ASPEP6",
        benefits: {
          ND: "200,000",
          AD: "1,000,000",
          AMR: "100,000",
          IH: "10,000",
          IHS: "10,000",
        },
        riderVal: "100,000",
      },
    ],
    riders: [
      {
        title:
          "Accident & Sickness In-Hospital Surgical Expenses (A & S In-Hospital Surgical Expenses)",
        description:
          "Some Injuries & Sickness at Hospital requires surgical procedure. This benefit provides cash compensation for surgical expenses as per surgical schedule.",
        class: ["A", "B", "C", "D"],
      },
    ],
  },
  {
    label: "Life Time Income Package",
    value: "LTI01",
    benefitList: [
      "Natural Death (ND)",
      "Accidental Death, Dismemberment & Permanent Total Disability (AD, D & PTD) - per month",
    ],
    package: [
      {
        label: "Executive Plan 1",
        value: "LTIEP1",
        benefits: {
          ND: "10,000",
          ADLT: "4,000",
        },
      },
      {
        label: "Executive Plan 2",
        value: "LTIEP2",
        benefits: {
          ND: "10,000",
          ADLT: "5,000",
        },
      },
      {
        label: "Executive Plan 3",
        value: "LTIEP3",
        benefits: {
          ND: "10,000",
          ADLT: "8,000",
        },
      },
      {
        label: "Executive Plan 4",
        value: "LTIEP4",
        benefits: {
          ND: "10,000",
          ADLT: "12,000",
        },
      },
      {
        label: "Executive Gold Plan 1",
        value: "LTIEGP1",
        benefits: {
          ND: "10,000",
          ADLT: "18,000",
        },
      },
      {
        label: "Executive Gold Plan 2",
        value: "LTIEGP2",
        benefits: {
          ND: "10,000",
          ADLT: "24,000",
        },
      },
      {
        label: "Executive Gold Plan 3",
        value: "LTIEGP3",
        benefits: {
          ND: "10,000",
          ADLT: "30,000",
        },
      },
      {
        label: "Executive Gold Plan 4",
        value: "LTIEGP4",
        benefits: {
          ND: "10,000",
          ADLT: "40,000",
        },
      },
    ],
  },
];
