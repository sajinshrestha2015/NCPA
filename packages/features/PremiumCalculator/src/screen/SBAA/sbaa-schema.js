import * as yup from "yup";
import { getAge, upperAgeLimit } from "../../util";

export const sbaaSchema = yup.object({
  dob: yup
    .date()
    .transform((value) => (isNaN(value) ? undefined : value))
    .required("Date of birth is required")
    .test("Age", "Age must be within 18 to 55 years old", (date) => {
      const age = getAge(date, "years");
      let upperlimit = upperAgeLimit(date, 55);
      return age >= 18 && upperlimit;
    }),
  sex: yup.string().required("You must select to proceed"),
  coverageAmount: yup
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
  LifetimeIncomeRider: yup.object().shape({
    typeCode: yup.string().nullable(),
    coverageAmount: yup
      .number()
      .when("typeCode", {
        is: (typeCode) => typeCode !== null,
        then: yup
          .number()
          .transform((value) => (isNaN(value) ? undefined : value))
          .min(1500, "Invalid amount entered")
          .max(40000, "Invalid amount entered")
          .required("You must enter coverage to proceed")
          .test(
            "multipleHundred",
            "Invalid amount entered. Amount should be in the multiples of hundreds.",
            (value) => value % 100 === 0
          ),
      })
      .nullable(),
  }),
});
