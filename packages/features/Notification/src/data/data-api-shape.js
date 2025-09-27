export const NotificationDataShape = {
  category: "string",
  coverageAmount: "NumberNoValue",
  desc: "string",
  descTitle: "string",
  notificationId: "string",
  ntfcnExpiryDate: "dateisostring",
  ntfcnIssueDate: "dateisostring",
  policydetails: {
    lateFee: "NumberNoValue",
    maturityAmount: "NumberNoValue",
    maturityDate: "dateisostring",
    paymentStatus: "string",
    planName: "string",
    policyNumber: "string",
    premiumPayment: {
      amount: "NumberNovalue",
      duedate: "dateisostring",
      paymentMethod: "string",
    },
    totalInterestAmount: "NumberNoValue",
  },
  rank: "NumberNoValue",
  read: "boolean",
  summary: "string",
  title: "string",
  type: "uppercaseunderscorestring",
  userId: "string",
};

export const OLProducts = [
  { name: "Endowment" },
  { name: "SBAA" },
  { name: "3PP" },
  { name: "EPP" },
];

export const NSProducts = ["Life Shield", "Life Care"];

export const UniversalLife = ["Future Care DPS"];

export const APL = ["Automatic Premium Loan"];

export const NFO = ["Non-Forfeiture Option"];
