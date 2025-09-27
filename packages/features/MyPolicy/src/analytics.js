import { trackAction, trackState } from "@metlife-one/adobeanalytics";

const myInsuranceAnalytics = (type, profile, time = null) => {
  const myInsuranceStateContext = {
    // "metlife.user.mcid": profile?.analyticsVisitorId
    //   ? profile.analyticsVisitorId
    //   : "",
    "metlife.user.id": profile?.analyticsVisitorId
      ? profile.analyticsVisitorId
      : "",
    "metlife.user.status": profile?.analyticsVisitorId
      ? "authenticated"
      : "unauthenticated",
  };
  const myInsurancePage = {
    "metlife.pagename": "NCPA : My Insurance",
  };

  switch (type) {
    case "myinsurancepage":
      return trackState({
        name: "NCPA : My Insurance",
        contextData: {
          ...myInsuranceStateContext,
          ...myInsurancePage,
        },
      });

    case "myinsurancecontactagentclick":
      return trackAction({
        name: "NCPA : My Insurance",
        contextData: {
          ...myInsuranceStateContext,
          ...myInsurancePage,
          "metlife.content.ctadetail": "Contact Agent",
        },
      });

    default:
      return null;
  }
};

export { myInsuranceAnalytics };
