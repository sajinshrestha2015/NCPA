import * as Yup from "yup";
import { getAge, upperAgeLimit } from "../../util";

const lifeshieldSchema = Yup.object().shape({
  age: Yup.date()
    .transform((value) => (isNaN(value) ? undefined : value))
    .required("You must select to proceed")
    .test("age", "Age must be within 18 to 59 years old", (date) => {
      const age = getAge(date, "years");
      let upperLimit = upperAgeLimit(date, 59);
      return age >= 18 && upperLimit;
    }),
  gender: Yup.string().required("Please select a sex"),
  plan: Yup.object().required("You must select to proceed"),
  package: Yup.string().required("You must select at least one package"),
  occupation: Yup.object().required("Please select an occupation"),
  modeOfPremiumPayment: Yup.object().required("You must select to proceed"),
});

export { lifeshieldSchema };
