import * as yup from "yup";
import { getAge, upperAgeLimit } from "../../util";

export const lifecareSchema = yup.object({
  dob: yup
    .date()
    .transform((value) => (isNaN(value) ? undefined : value))
    .required("Date of birth is required")
    .test("age", "Age must be within 18 to 55 years old", (date) => {
      const age = getAge(date, "years");
      let upperLimit = upperAgeLimit(date, 55);
      return age >= 18 && upperLimit;
    }),
  gender: yup.string().required("You must select to proceed"),
  policyCoverageAmount: yup
    .number()
    .transform((value) => (isNaN(value) ? undefined : value))
    .min(50000, "Invalid amount entered")
    .max(50000000, "Invalid amount entered")
    .required("You must enter coverage to proceed")
    .test(
      "multipleThousands",
      "Invalid amount entered. Amount should be in the multiples of thousands.",
      (value) => value % 1000 === 0
    ),
  modeOfPremiumPayment: yup.object().required("You must select to proceed"),
  policyTerm: yup.object().required("You must select to proceed"),
});
