import * as yup from "yup";

const ContactDetailsSchema = yup.object({
  customerName: yup.string().required("You must enter your name"),
  district: yup.object().required("You must select one district"),
  mobileNumber: yup
    .string()
    .matches(/([0-9\s\-]{7,})(?:\s*(?:#|x\.?|ext\.?|extension)\s*(\d+))?$/, {
      message: "Please enter valid number.",
      excludeEmptyString: false,
    })
    .required("You must enter your mobile number"),
  email: yup.string().email().nullable().notRequired(),
  termsandcondition: yup
    .boolean()
    .oneOf([true], "You must agree to proceed")
    .required(),
});

export { ContactDetailsSchema };
