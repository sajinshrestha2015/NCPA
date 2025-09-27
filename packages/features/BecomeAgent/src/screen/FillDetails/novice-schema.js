import * as Yup from "yup";

Yup.addMethod(Yup.string, "shouldBeNumber", function (errorMessage) {
  return this.test(`test-phoneNumber-string`, errorMessage, function (value) {
    const { path, createError } = this;

    return (
      (value && /^9\d{9}$/.test(value)) ||
      createError({ path, message: errorMessage })
    );
  });
});

export const noviceSchema = Yup.object({
  fullName: Yup.string()
    .required("Full name is required")
    .max(
      60,
      "Incorrect input. Your name can be maximum 60 characters in length."
    ),
  contactNumber: Yup.string()
    .required("Contact number is required")
    .typeError("Contact number should be numeric.")
    .shouldBeNumber('Incorrect Input. Mobile Number is invalid.')
    .length(10, "Incorrect Input. Mobile Number Contains Only 10 digits."),
  contactEmail: Yup.string()
    .email("Please enter a valid email address")
    .required("Contact email is required")
    .max(
      60,
      "Incorrect input. Your email address can be maximum 60 characters in length."
    ),
  province: Yup.object().required("Province is required"),
  district: Yup.object(),
  preferredAgency: Yup.object(),
  educationLevel: Yup.object(),
  comments: Yup.string().max(1000),
  agreeTnc: Yup.bool()
    .oneOf([true], "You must agree to the Terms and Conditions to proceed")
    .required("You must agree to the Terms and Conditions to proceed"),
});
