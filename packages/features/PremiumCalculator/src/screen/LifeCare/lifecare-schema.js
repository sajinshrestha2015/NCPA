import * as yup from "yup";
import { getAge, upperAgeLimit } from "../../util";

export const lifecareSchema = yup.object({
  dob: yup
    .date()
    .transform((value) => (isNaN(value) ? undefined : value))
    .required("Date of birth is required")
    .test("age", "Age must be within 18 to 60 years old", (date) => {
      const age = getAge(date, "years");
      let upperLimit = upperAgeLimit(date, 60);
      return age >= 18 && upperLimit;
    }),
  gender: yup.string().required("You must select to proceed"),
  policyCoverageAmount: yup
    .number()
    .transform((value) => (isNaN(value) ? undefined : value))
    .min(200000, "Invalid amount entered")
    .max(15000000, "Invalid amount entered")
    .required("You must enter coverage to proceed")
    .test(
      "multipleThousands",
      "Invalid amount entered. Amount should be in the multiples of thousands.",
      (value) => value % 1000 === 0
    ),
  modeOfPremiumPayment: yup.object().required("You must select to proceed"),
  policyTerm: yup.object().required("You must select to proceed"),
  riderBrave: yup.object().shape({
    typeCode: yup.string().nullable(),
    coverageAmount: yup
      .number()
      .when("typeCode", {
        is: (typeCode) => typeCode !== null,
        then: yup
          .number()
          .transform((value) => (isNaN(value) ? undefined : value))
          .min(200000, "Invalid amount entered")
          .max(5000000, "Invalid amount entered")
          .required("You must enter coverage to proceed")
          .test(
            "multipleThousands",
            "Invalid amount entered. Amount should be in the multiples of thousands.",
            (value) => value % 1000 === 0
          ),
      })
      .nullable(),
  }),
  riderBeautiful: yup.object().shape({
    typeCode: yup.string().nullable(),
    coverageAmount: yup
      .number()
      .when("typeCode", {
        is: (typeCode) => typeCode !== null,
        then: yup
          .number()
          .transform((value) => (isNaN(value) ? undefined : value))
          .min(200000, "Invalid amount entered")
          .max(5000000, "Invalid amount entered")
          .required("You must enter coverage to proceed")
          .test(
            "multipleThousands",
            "Invalid amount entered. Amount should be in the multiples of thousands.",
            (value) => value % 1000 === 0
          ),
      })
      .nullable(),
  }),
});
