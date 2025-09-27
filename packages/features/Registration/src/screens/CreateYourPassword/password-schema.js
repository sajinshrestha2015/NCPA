import * as yup from "yup";
import YupPassword from "yup-password";

YupPassword(yup);

export const passwordSchema = yup.object({
  password: yup
    .string()
    .min(8)
    .matches(/[a-zA-Z]/, "Must contain at least one alphabet character")
    .max(40)
    .matches(
      /^(?!.*(metlife|password)).*$/i,
      'Must not contain the words "metlife" or "password"'
    ) // Rule to not contain "metlife" or "password", case insensitive
    .minNumber(1)
    .required(),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password"), null], "Passwords do not match")
    .required("Passwords do not match"),
});
