import { trackAction, trackState } from "../analytics";

export const registrationAnalytics = (
  type,
  profile,
  time = null,
  route = "",
  prevroute = "",
  errormessage = ""
) => {
  const registrationStateContext = {
    "metlife.user.id": profile?.analyticsVisitorID
      ? profile.analyticsVisitorID
      : "",
    "metlife.user.status": profile?.analyticsVisitorID
      ? "authenticated"
      : "unauthenticated",
  };

  const homepage = {
    "metlife.pagename": "NCPA: Homepage",
  };

  const policyCheck = {
    "metlife.pagename": "NCPA: Account Registration - Policy Check",
    "metlife.content.previouspage": "NCPA: Homepage",
  };

  const mobileNumber = {
    "metlife.pagename": "NCPA: Account Registration - enter Mobile Number",
    "metlife.content.previouspage": "NCPA: Account Registration - Policy Check",
  };

  const policyNumber = {
    "metlife.pagename": "NCPA: Account Registration - enter Policy Number",
    "metlife.content.previouspage": "NCPA: Account Registration - Policy Check",
  };

  const verifyAccount = {
    "metlife.pagename": "NCPA: Account Registration - Verify Account",
    "metlife.content.previouspage":
      "NCPA: Account Registration - mobile Number / Policy Number",
  };

  const createPassword = {
    "metlife.pagename": "NCPA: Account Registration - Create Password",
    "metlife.content.previouspage":
      "NCPA: Account Registration - Verify Account",
  };

  const biometric = {
    "metlife.pagename": "NCPA: Account Registration - Biometric prompt",
    "metlife.content.previouspage":
      "NCPA: Account Registration - Create New Password",
  };

  const registrationSuccess = {
    "metlife.pagename": "NCPA: Account Registration - Success Screen",
    "metlife.content.previouspage":
      "NCPA: Account Registration - Biometric Prompt",
  };
  const registrationError = {
    "metlife.pagename": `${route}`,
    "metlife.content.previouspage": `${prevroute}`,
    "metlife.content.errorMessage": `${errormessage}`,
    "metlife.event.registrationFailure": "1",
    "metlife.event.buttonclick": "1",
  };

  switch (type) {
    case "homepageState":
      const homepageContext = {
        ...registrationStateContext,
        ...homepage,
      };

      return trackState({
        name: "NCPA: Homepage",
        contextData: homepageContext,
      });
    case "homepageAction":
      const homepageAction = {
        ...registrationStateContext,
        ...homepage,
        "metlife.content.ctadetail": "Register Button",
      };
      return trackAction({
        name: "NCPA: Homepage - Register Button clicked",
        contextData: homepageAction,
      });
    case "policyCheckState":
      return trackState({
        name: "NCPA: Registration Start",
        contextData: {
          ...registrationStateContext,
          ...policyCheck,
          "metlife.event.registrationStart": "1",
        },
      });
    case "policyNoAction":
      return trackAction({
        name: "NCPA: Policy Check - No",
        contextData: {
          ...registrationStateContext,
          ...policyCheck,
          "metlife.content.ctadetail": "Policy Check - No",
        },
      });
    case "policyYesAction":
      return trackAction({
        name: "NCPA: Policy Check - Yes",
        contextData: {
          ...registrationStateContext,
          ...policyCheck,
          "metlife.content.ctadetail": "Policy Check - Yes",
        },
      });
    case "enterMobileState":
      return trackState({
        name: "NCPA: Enter Mobile Number",
        contextData: {
          ...registrationStateContext,
          ...mobileNumber,
        },
      });
    case "enterMobileAction":
      return trackAction({
        name: "NCPA: Request verificaton Code",
        contextData: {
          ...registrationStateContext,
          ...mobileNumber,
          "metlife.content.ctadetail": "Request Verification Code",
        },
      });
    case "enterPolicyState":
      return trackState({
        name: "NCPA: Enter Policy Number",
        contextData: {
          ...registrationStateContext,
          ...policyNumber,
        },
      });
    case "enterPolicyAction":
      return trackAction({
        name: "NCPA: Request verification Code",
        contextData: {
          ...registrationStateContext,
          ...policyNumber,
          "metlife.content.ctadetail": "Request Verification Code",
        },
      });
    case "verifyAccountState":
      return trackState({
        name: "NCPA: Verify OTP",
        contextData: {
          ...registrationStateContext,
          ...verifyAccount,
        },
      });
    case "verifyAccountAction":
      return trackAction({
        name: "NCPA: Verify Account",
        contextData: {
          ...registrationStateContext,
          ...verifyAccount,
          "metlife.content.ctadetail": "Continue",
        },
      });
    case "createPasswordState":
      return trackState({
        name: "NCPA: Create password page",
        contextData: {
          ...registrationStateContext,
          ...createPassword,
        },
      });
    case "createPasswordAction":
      return trackAction({
        name: "NCPA: Create Password",
        contextData: {
          ...registrationStateContext,
          ...createPassword,
          "metlife.content.ctadetail": "Create Password",
        },
      });
    case "biometricState":
      return trackState({
        name: "NCPA: Biometrics",
        contextData: {
          ...registrationStateContext,
          ...biometric,
        },
      });
    case "biometricSkipAction":
      return trackAction({
        name: "NCPA: Biometric Skip",
        contextData: {
          ...registrationStateContext,
          ...biometric,
          "metlife.content.ctadetail": "Skip for Now",
        },
      });
    case "biometricEnableAction":
      return trackAction({
        name: "NCPA: Biometric Enable",
        contextData: {
          ...registrationStateContext,
          ...biometric,
          "metlife.content.ctadetail": "Enable Biometric",
        },
      });
    case "biometricSettingAction":
      return trackAction({
        name: "Biometric: Go to settings",
        contextData: {
          ...registrationStateContext,
          ...biometric,
          "metlife.content.ctadetail": "Go to Settings",
        },
      });
    case "registrationComplete":
      return trackState({
        name: "NCPA: Registration Complete",
        contextData: {
          ...registrationStateContext,
          ...registrationSuccess,
          "metlife.event.registrationComplete": "1",
          "metlife.event.registrationJourneyDuration": time,
        },
      });
    case "registrationError":
      return trackAction({
        name: "NCPA: Registration Error",
        contextData: {
          ...registrationStateContext,
          ...registrationError,
        },
      });
    default:
      return null;
  }
};
