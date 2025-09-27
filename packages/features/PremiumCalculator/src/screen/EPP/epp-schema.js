import * as yup from "yup";
import { getAge, upperAgeLimit } from "../../util";

export const eppSchema = yup.object({
  parentDob: yup
    .date()
    .transform((value) => (isNaN(value) ? undefined : value))
    .required("You must enter Date of Birth to proceed")
    .test("parentAge", "Age must be within 21 to 55 years old", (date) => {
      const age = getAge(date, "years");
      let upperlimit = upperAgeLimit(date, 55);
      return age >= 21 && upperlimit;
    }),
  parentGender: yup.string().required("You must select to proceed"),
  dependentDob: yup
    .date()
    .transform((value) => (isNaN(value) ? undefined : value))
    .required("You must enter Date of Birth to proceed")
    .test(
      "dependentAge",
      "Child age must be within 1 month to 15 years old",
      (date) => {
        const ageMonths = getAge(date, "months");
        let upperLimit15 = upperAgeLimit(date, 15);

        return ageMonths >= 1 && upperLimit15;
      }
    ),
  dependentGender: yup.string().required("You must select to proceed"),
  policyCoverageAmount: yup
    .number()
    .transform((value) => (isNaN(value) ? undefined : value))
    .min(50000, "Invalid amount entered")
    .max(5000000, "Invalid amount entered")
    .required("You must enter coverage to proceed")
    .test(
      "multipleThousands",
      "Invalid amount entered. Amount should be in the multiples of thousands.",
      (value) => value % 1000 === 0
    ),
  modeOfPremiumPayment: yup.object().required("You must select to proceed"),
  policyTerm: yup.object().required("You must select to proceed"),
  riderPersonalAccident: yup.boolean().nullable(),
  riderDisabilityProtection: yup.boolean().nullable(),
});
