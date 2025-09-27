import { trackAction, trackState } from "@metlife-one/adobeanalytics";

//SAMPLE IMPLEMENTATION
const sampleAnalytics = (type, profile) => {
  const registrationStateContext = {
    "metlife.user.id": profile?.analyticsVisitorID
      ? profile.analyticsVisitorID
      : "", //DO NO USE PII (Personal Identification Identifier, e.g Phone number, email etc etc) information from user
    "metlife.user.status": profile?.analyticsVisitorID
      ? "authenticated"
      : "unauthenticated",
  };

  const homepage = {
    "metlife.pagename": "NCPA:Homepage",
  };

  const policyCheck = {
    "metlife.pagename": "NCPA:Account Registration - Policy Check",
    "metlife.content.previouspage": "NCPA:Homepage",
  };

  const mobileNumber = {
    "metlife.pagename": "NCPA:Account Registration - enter Mobile Number",
    "metlife.content.previouspage": "NCPA:Account Registration - Policy Check",
  };

  const policyNumber = {
    "metlife.pagename": "NCPA:Account Registration - enter Policy Number",
    "metlife.content.previouspage": "NCPA:Account Registration - Policy Check",
  };

  const verifyAccount = {
    "metlife.pagename": "NCPA:Account Registration - Verify Account",
    "metlife.content.previouspage":
      "NCPA:Account Registration - mobile Number / Policy Number",
  };

  const createPassword = {
    "metlife.pagename": "NCPA:Account Registration - Create Password",
    "metlife.content.previouspage":
      "NCPA:Account Registration - Verify Account",
  };

  const biometric = {
    "metlife.pagename": "NCPA:Account Registration - Biometric prompt",
    "metlife.content.previouspage":
      "NCPA:Account Registration - Create New Password",
  };

  const registrationSuccess = {
    "metlife.pagename": "NCPA:Account Registration - Success Screen",
    "metlife.content.previouspage":
      "NCPA:Account Registration - Biometric Prompt",
  };

  switch (type) {
    case "homepageState":
      return trackState("", { ...registrationStateContext, ...homepage });
    case "homepageAction":
      return trackAction("NCPA:Homepage - Register Button clicked", {
        ...registrationStateContext,
        ...homepage,
        "metlife.content.ctadetail": "Register Button",
      });
    case "policyCheckState":
      return trackState("NCPA: Registration Start", {
        ...registrationStateContext,
        ...policyCheck,
        "metlife.event.registrationStart": 1,
      });
    case "policyNoAction":
      return trackAction("NCPA Policy Check No", {
        ...registrationStateContext,
        ...policyCheck,
        "metlife.content.ctadetail": "Policy Check - No",
      });
    case "policyYesAction":
      return trackAction("NCPA Policy Check Yes", {
        ...registrationStateContext,
        ...policyCheck,
        "metlife.content.ctadetail": "Policy Check - Yes",
      });
    case "enterMobileState":
      return trackState("", { ...registrationStateContext, ...mobileNumber });
    case "enterMobileAction":
      return trackAction("NCPA: Request verificaton Code", {
        ...registrationStateContext,
        ...mobileNumber,
        "metlife.content.ctadetail": "Request Verification Code",
      });
    case "enterPolicyState":
      return trackState("", { ...registrationStateContext, ...policyNumber });
    case "enterPolicyAction":
      return trackAction("NCPA: Request verification Code", {
        ...registrationStateContext,
        ...policyNumber,
        "metlife.content.ctadetail": "Request Verification Code",
      });
    case "verifyAccountState":
      return trackState("", { ...registrationStateContext, ...verifyAccount });
    case "verifyAccountAction":
      return trackAction("NCPA: Verify Account", {
        ...registrationStateContext,
        ...verifyAccount,
        "metlife.content.ctadetail": "Continue",
      });
    case "createPasswordState":
      return trackState("", { ...registrationStateContext, ...createPassword });
    case "createPasswordAction":
      return trackAction("NCPA: Create Password", {
        ...registrationStateContext,
        ...createPassword,
        "metlife.content.ctadetail": "Create Password",
      });
    case "biometricState":
      return trackState("", { ...registrationStateContext, ...biometric });
    case "biometricSkipAction":
      return trackAction("Biometric Skip", {
        ...registrationStateContext,
        ...biometric,
        "metlife.content.ctadetail": "Skip for Now",
      });
    case "biometricEnableAction":
      return trackAction("Biometric Enable", {
        ...registrationStateContext,
        ...biometric,
        "metlife.content.ctadetail": "Enable Biometric",
      });
    case "biometricSettingAction":
      return trackAction("Biometric:Go to settings", {
        ...registrationStateContext,
        ...biometric,
        "metlife.content.ctadetail": "Go to Settings",
      });
    case "registrationComplete":
      return trackState("", {
        ...registrationStateContext,
        ...registrationSuccess,
        "metlife.content.registrationComplete": 1,
      });
    default:
      return null;
  }
};

export { sampleAnalytics };
