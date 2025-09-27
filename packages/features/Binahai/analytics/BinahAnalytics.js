import { trackAction, trackState } from "@metlife-one/adobeanalytics";

const binahAnalytics = (type, profile, time = null) => {
  const binahStateContext = {
    "metlife.user.id": profile?.analyticsVisitorID
      ? profile.analyticsVisitorID
      : "",
    "metlife.user.status": profile?.analyticsVisitorID
      ? "authenticated"
      : "unauthenticated",
  };

  const homepage = {
    "metlife.pagename": "NCPA: 360Health",
  };

  const tncCheck = {
    "metlife.pagename":
      "NCPA: 360Health:Health Risk Assessment - Terms n Conditions",
    "metlife.content.previouspage": "NCPA: Homepage",
  };

  const selectScanType = {
    "metlife.pagename":
      "NCPA: 360Health:Health Risk Assessment - Select Facial or Finger",
    "metlife.content.previouspage":
      "NCPA: 360Health:Health Risk Assessment - Terms n Conditions",
  };

  const getReady = {
    "metlife.pagename":
      "NCPA: 360Health:Health Risk Assessment - Get Ready for Scanning",
    "metlife.content.previouspage":
      "NCPA: 360Health:Health Risk Assessment - Select Facial or Finger",
  };

  const scanning = {
    "metlife.pagename": "NCPA: 360Health:Health Risk Assessment - Scanning",
    "metlife.content.previouspage":
      "NCPA: 360Health:Health Risk Assessment - Get Ready for Scanning",
  };

  switch (type) {
    case "binahlanding":
      return trackState({
        name: "",
        contextData: { ...binahStateContext, ...homepage },
      });
    case "homepageAction":
      return trackAction({
        name: "NCPA:Homepage - Assessment Button clicked",
        contextData: {
          ...binahStateContext,
          ...homepage,
          "metlife.content.ctadetail": "Take Assessment",
        },
      });
    case "binahStepOneState":
      return trackState({
        name: "NCPA: 360 Health: Binah Steps Start",
        contextData: {
          ...binahStateContext,
          ...tncCheck,
          "metlife.event.binahStart": "1", //will need to add event.binahComplete = "1" when the journey complete
        },
      });
    case "binahStepOneAction":
      return trackAction({
        name: "NCPA: 360 Health: Binah to Step Two",
        contextData: {
          ...binahStateContext,
          ...tncCheck,
          "metlife.content.binahSelectType": "Step Two - Select Scan Type",
        },
      });

    case "binahStepTwoState":
      return trackState({
        name: "NCPA: 360 Health: Binah Steps Start",
        contextData: {
          ...binahStateContext,
          ...selectScanType,
        },
      });

    case "binahScanTypeSelectfaceAction":
      return trackAction({
        name: "NCPA: 360 Health: Binah to Step Three",
        contextData: {
          ...binahStateContext,
          ...selectScanType,
          "metlife.content.binahSelectFaceType": "Scan Type - face - selected",
        },
      });

    case "binahScanTypeSelectfingerAction":
      return trackAction({
        name: "NCPA: 360 Health: Binah to Step Three",
        contextData: {
          ...binahStateContext,
          ...selectScanType,
          "metlife.content.binahSelectFingerType":
            "Scan Type - finger - selected",
        },
      });

    case "binahStepThreeState":
      return trackState({
        name: "NCPA: 360 Health: Binah to Start Scanning",
        contextData: {
          ...binahStateContext,
          ...getReady,
        },
      });

    case "binahStepThreeAction":
      return trackAction({
        name: "NCPA: 360 Health: Binah to Init Scanning",
        contextData: {
          ...binahStateContext,
          ...getReady,
          "metlife.content.binahGetReady": "Start",
        },
      });

    case "binahScanNowAction":
      return trackAction({
        name: "NCPA: Health Risk Assessment:  Scan Now",
        contextData: {
          ...binahStateContext,
          ...getReady,
          "metlife.content.ctadetail": "Scan Now",
        },
      });

    case "binahCameraState":
      return trackState({
        name: "NCPA: 360 Health: Binah Started Scanning",
        contextData: {
          ...binahStateContext,
          ...scanning,
        },
      });

    case "binahScanResult":
      return trackState({
        name: "NCPA: Health Risk Assessment: Scan Results",
        contextData: {
          ...binahStateContext,
          ...scanning,
        },
      });

    case "healthRiskAssessment":
      return trackState({
        name: "NCPA: Health Risk Assessment",
        contextData: {
          ...binahStateContext,
          ...scanning,
        },
      });

    default:
      return null;
  }
};

export { binahAnalytics };
