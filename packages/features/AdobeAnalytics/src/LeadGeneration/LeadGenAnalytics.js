import { trackAction, trackState } from "@metlife-one/adobeanalytics";

export const leadGenAnalytics = (type, profile, time = null, route) => {
  const leadGenStateContext = {
    "metlife.user.id": profile?.analyticsVisitorID
      ? profile.analyticsVisitorID
      : "",
    "metlife.user.status": profile?.analyticsVisitorID
      ? "authenticated"
      : "unauthenticated",
  };
  const myLifeCardPreLogin = {
    "metlife.pagename": "NCPA : My Life Card : PreLogin",
  };
  const myLifeCardAppointmentIntro = {
    "metlife.pagename": "NCPA : My Life Card : Appointment Intro",
  };
  const myLifeCardDigitalCard = {
    "metlife.pagename": "NCPA :My Life Card : Digital Card",
  };
  const myLifeCardDigitalCardEnlarge = {
    "metlife.pagename": "NCPA : My Life Card : Digital Card Enlarge",
  };
  const premiumCalculatorHome = {
    "metlife.pagename": "NCPA: Premium Calc: Select a Plan",
  };
  const premiumCalculatorSelectCalculate = {
    "metlife.pagename": `NCPA: Select a Plan : ${route} Premium Calculator`,
    "metlife.content.ctadetail": "Calculate Premium",
    "metlife.event.buttonclick": "1",
    "metlife.content.previouspage": "NCPA: Premium Calc: Select a Plan",
  };

  const premiumCalculatorSelectDetail = {
    "metlife.pagename": `NCPA: Select a Plan : Product Detail ${route}`,
    "metlife.content.ctadetail": "Product Details",
    "metlife.event.buttonclick": "1",
  };

  const calculatePremiumPage = {
    "metlife.pagename": `NCPA: Premium Calc: Fill in coverage details - ${route}`,
    "metlife.content.ctadetail": "Calculate Premium",
    "metlife.content.previouspage": "NCPA: Premium Calc : Select a Plan",
    "metlife.event.buttonclick": "1",
  };

  const calculatePremiumError = {
    "metlife.pagename": `NCPA: Premium Calc: Fill in coverage details Error - ${route}`,
    "metlife.content.ctadetail": "Calculate Premium",
    "metlife.content.previouspage": "NCPA: Premium Calc : Select a Plan",
    "metlife.event.formError": "1",
    "metlife.content.errorMessage":
      "Required form information was not filled in",
    "metlife.event.buttonclick": "1",
  };

  const estimatedAnnualPremiumState = {
    "metlife.pagename": `NCPA: Premium Calc : Estimated Annual Premium - ${route}`,
    "metlife.content.previouspage": `NCPA: Premium Calc: Fill in coverage details - ${route}`,
  };

  const speakToAnAgentAction = {
    "metlife.content.ctadetail": "Speak with an Agent",
    "metlife.event.buttonclick": "1",
  };
  const backToEntryPoint = {
    "metlife.content.ctadetail": "Back to [Entry Point]",
    "metlife.event.buttonclick": "1",
  };

  const contactFormState = {
    "metlife.pagename": "NCPA: Contact Form",
    "metlife.event.formStart": "1",
    "metlife.content.previouspage": `NCPA: ${route}`,
  };

  const contactFormAction = {
    "metlife.event.buttonclick": "1",
    "metlife.content.ctadetail": "Submit",
    "metlife.pagename": "NCPA: Contact Form",
    "metlife.content.previouspage": `NCPA: ${route}`,
  };

  const contactFormComplete = {
    "metlife.event.formComplete": "1",
    "metlife.content.previouspage": "NCPA: Contact Form",
    "metlife.pagename": "NCPA: Contact Form Complete",
  };

  const contactFormError = {
    "metlife.pagename": "NCPA: Contact Form",
    "metlife.event.formError": "1",
    "metlife.content.previouspage": `NCPA: ${route}`,
  };

  switch (type) {
    case "mylifecardprelogin":
      return trackState({
        name: "",
        contextData: {
          ...leadGenStateContext,
          ...myLifeCardPreLogin,
        },
      });
    case "mylifecardappointmentintro":
      return trackState({
        name: "",
        contextData: {
          ...leadGenStateContext,
          ...myLifeCardAppointmentIntro,
        },
      });
    case "mylifecardappointmentenjoybenefitsintro":
      return trackAction({
        name: "",
        contextData: {
          ...leadGenStateContext,
          ...myLifeCardAppointmentIntro,
          "metlife.content.ctadetail": "Enjoy Benefits",
        },
      });
    case "mylifecarddigitalcard":
      return trackState({
        name: "",
        contextData: {
          ...leadGenStateContext,
          ...myLifeCardDigitalCard,
        },
      });
    case "mylifecarddigitalcardpress":
      return trackAction({
        name: "",
        contextData: {
          ...leadGenStateContext,
          ...myLifeCardDigitalCard,
          "metlife.content.ctadetail": "Life Card",
        },
      });
    case "mylifecarddigitalcardenlarge":
      return trackState({
        name: "",
        contextData: {
          ...leadGenStateContext,
          ...myLifeCardDigitalCardEnlarge,
        },
      });
    case "premiumCalculatorHome":
      return trackState({
        name: "",
        contextData: { ...premiumCalculatorHome, ...leadGenStateContext },
      });
    case "premiumCalculatorSelectPlan":
      return trackAction({
        name: "Calculate Premium",
        contextData: {
          ...leadGenStateContext,
          ...premiumCalculatorSelectCalculate,
        },
      });
    case "premiumCalculatorSelectDetail":
      return trackAction({
        name: "Product details",
        contextData: {
          ...leadGenStateContext,
          ...premiumCalculatorSelectDetail,
        },
      });
    case "calculatePremium":
      return trackAction({
        name: `${route} - Calculate Premium`,
        contextData: { ...leadGenStateContext, ...calculatePremiumPage },
      });

    case "calculatePremiumError":
      return trackAction({
        name: `NCPA: Premium Calc: Fill in coverage details Error - ${route}`,
        contextData: { ...leadGenStateContext, ...calculatePremiumError },
      });

    case "estimatedAnnualPremiumState":
      return trackState({
        name: "",
        contextData: {
          ...leadGenStateContext,
          ...estimatedAnnualPremiumState,
        },
      });

    case "estimatedAnnualPremiumSpeak":
      return trackAction({
        name: "Speak with an Agent",
        contextData: {
          ...leadGenStateContext,
          ...estimatedAnnualPremiumState,
          ...speakToAnAgentAction,
        },
      });

    case "estimatedAnnualPremiumReturn":
      return trackAction({
        name: "Back to [Entry Point]",
        contextData: {
          ...leadGenStateContext,
          ...estimatedAnnualPremiumState,
          ...backToEntryPoint,
        },
      });

    case "speakToAnAgentState":
      return trackState({
        name: "NCPA: Contact Form",
        contextData: {
          ...leadGenStateContext,
          ...contactFormState,
        },
      });

    case "speakToAnAgentAction":
      return trackAction({
        name: "",
        contextData: {
          ...leadGenStateContext,
          ...contactFormAction,
        },
      });
    case "contactFormComplete":
      return trackState({
        name: "NCPA: Contact Form Complete",
        contextData: {
          ...leadGenStateContext,
          ...contactFormComplete,
        },
      });
    case "contactFormError":
      return trackAction({
        name: "NCPA: Contact Form Error",
        contextData: {
          ...leadGenStateContext,
          ...contactFormError,
        },
      });
    case "contactFormState":
      return trackState({
        name: "",
        contextData: {
          ...leadGenStateContext,
          ...contactFormState,
        },
      });

    case "contactFormAction":
      return trackAction({
        name: "NCPA: Contact Form Submit",
        contextData: {
          ...leadGenStateContext,
          ...contactFormAction,
        },
      });
    default:
      return null;
  }
};
