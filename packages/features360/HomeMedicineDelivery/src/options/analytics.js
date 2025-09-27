import { trackAction, trackState } from "@metlife-one/adobeanalytics";

const homeMedicineDeliveryAnalytics = (type, profile, time = null) => {
  const homeMedicineDeliveryStateContext = {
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
  const homeMedicineDeliveryPage = {
    "metlife.pagename": "NCPA : Home Medicine Delivery",
  };

  switch (type) {
    case "homemedicinedeliverypage":
      return trackState({
        name: "NCPA : Home Medicine Delivery",
        contextData: {
          ...homeMedicineDeliveryStateContext,
          ...homeMedicineDeliveryPage,
        },
      });

    case "homemedicineregisterbuttonclick":
      return trackAction({
        name: "NCPA : Home Medicine Delivery",
        contextData: {
          ...homeMedicineDeliveryStateContext,
          ...homeMedicineDeliveryPage,
          "metlife.content.ctadetail": "Register",
        },
      });

    case "homemedicineloginbuttonclick":
      return trackAction({
        name: "NCPA : Home Medicine Delivery",
        contextData: {
          ...homeMedicineDeliveryStateContext,
          ...homeMedicineDeliveryPage,
          "metlife.content.ctadetail": "Login",
        },
      });
    case "homemedicinecallbuttonclick":
      return trackAction({
        name: "NCPA : Home Medicine Delivery",
        contextData: {
          ...homeMedicineDeliveryStateContext,
          ...homeMedicineDeliveryPage,
          "metlife.content.ctadetail": "Call My Agent",
        },
      });

    default:
      return null;
  }
};

export { homeMedicineDeliveryAnalytics };
