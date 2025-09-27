import * as yup from "yup";
import { getAge, upperAgeLimit } from "../../util";

export const dpsSchema = yup.object({
  dob: yup
    .date()
    .transform((value) => (isNaN(value) ? undefined : value))
    .required("You must select to proceed")
    .test("age", "Age must be within 18 to 54 years old", (date) => {
      const age = getAge(date, "years");
      let upperlimit = upperAgeLimit(date, 54);
      return age >= 18 && upperlimit;
    }),
  gender: yup.string().required(),
  planCode: yup.object().required("You must select to proceed"),
  policyCoverageAmount: yup.number().when("planCode", {
    is: (planCode) => planCode?.value === "Gold",
    then: yup
      .number()
      .transform((value) => (isNaN(value) ? undefined : value))
      .min(120000, "Invalid amount entered")
      .max(15000000, "Invalid amount entered")
      .required("You must enter coverage amount to proceed")
      .test(
        "multipleThousands",
        "Invalid amount entered. Amount should be in the multiples of thousands.",
        (value) => value % 1000 === 0
      ),
    otherwise: yup
      .number()
      .transform((value) => (isNaN(value) ? undefined : value))
      .nullable(),
  }),
  personalAccidentCoverage: yup.number().when("planCode", {
    is: (planCode) => planCode?.value === "Silver",
    then: yup
      .number()
      .transform((value) => (isNaN(value) ? undefined : value))
      .min(240000, "Invalid amount entered")
      .max(30000000, "Invalid amount entered")
      .required("You must enter coverage amount to proceed")
      .test(
        "multipleThousands",
        "Invalid amount entered. Amount should be in the multiples of thousands.",
        (value) => value % 1000 === 0
      ),
    otherwise: yup
      .number()
      .transform((value) => (isNaN(value) ? undefined : value))
      .nullable(),
  }),
  modeOfPremiumPayment: yup.object().required("You must select to proceed"),
  policyTerm: yup.object().required("You must select to proceed"),
  riderCriticalIllness: yup.boolean().nullable(),
  riderFamilyProtection: yup.boolean().nullable(),
});
