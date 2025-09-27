import { trackAction, trackState } from "@metlife-one/adobeanalytics";

const teleDoctorAnalytics = (type, profile, time = null) => {
  const teleDoctorStateContext = {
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

  const medicalconcernpage = {
    "metlife.pagename": "NCPA : Tele Doc : Select Your Medical Concern",
  };

  const detailpage = {
    "metlife.pagename": "NCPA : Tele Doc : Step1 Detail",
    "metlife.content.previouspage":
      "NCPA : Tele Doc : Select Your Medical Concern",
  };

  const doctorpage = {
    "metlife.pagename": "NCPA : Tele Doc : Select Doctor Steps 2",
    "metlife.content.previouspage":
      "NCPA : Tele Doc : Select Your Medical Concern",
  };

  const patientinformationpage = {
    "metlife.pagename": "NCPA : Tele Doc : Enter Patient's Information",
    "metlife.content.previouspage": "NCPA : Tele Doc : Select Doctor Steps 2",
  };

  const preferreddatetimepage = {
    "metlife.pagename": "NCPA : Tele Doc : Consultation Date and Time",
    "metlife.content.previouspage": "NCPA : Tele Doc : Enter Symptoms",
  };

  const confirmdetailspage = {
    "metlife.pagename": "NCPA : Tele Doc : Confirm Details",
    "metlife.content.previouspage":
      "NCPA : Tele Doc : Consultation Date and Time",
  };

  const appointmentpendingwithdoctorpage = {
    "metlife.pagename": "NCPA : Tele Doc : Appointment Pending with Doctor",
    "metlife.content.previouspage": "NCPA : Tele Doc : Confirm Details",
  };
  switch (type) {
    case "medicalconcernpageState":
      return trackState({
        name: "",
        contextData: {
          ...teleDoctorStateContext,
          ...medicalconcernpage,
          "metlife.event.teleDoctorStart": "1",
        },
      });
    case "medicalconcernpageAction":
      const contextD = {
        "metlife.content.ctadetail": "Next Button",
        "metlife.event.buttonclick": "1",
      };
      const contextD1 = {
        ...teleDoctorStateContext,
        ...medicalconcernpage,
        ...contextD,
      };
      // __DEV__ && console.log(onsole.log("contextD1", contextD1);
      return trackAction({
        name: "NCPA : Tele Doc : Select Your Medical Concern - Next Button clicked",
        contextData: contextD1,
      });
    case "detailpageAction":
      return trackAction({
        name: "NCPA : Tele Doc : Step1 Detail",
        contextData: {
          ...teleDoctorStateContext,
          ...detailpage,
          "metlife.content.ctadetail": "Select Button",
          "metlife.event.buttonclick": "1",
        },
      });
    case "doctorpageState":
      return trackState({
        name: "NCPA : Tele Doc : Select Doctor Steps 2",
        contextData: {
          ...teleDoctorStateContext,
          ...doctorpage,
        },
      });
    case "doctorpageAction":
      return trackAction({
        name: "NCPA : Tele Doc : Select Doctor Steps 2",
        contextData: {
          ...teleDoctorStateContext,
          ...doctorpage,
          "metlife.content.ctadetail": "Doctor's Card",
          "metlife.event.buttonclick": "1",
        },
      });
    case "patientinformationpageAction":
      return trackAction({
        name: "NCPA : Tele Doc : Enter Patient's Information",
        contextData: {
          ...teleDoctorStateContext,
          ...patientinformationpage,
          "metlife.content.ctadetail": "Next Button",
          "metlife.event.buttonclick": "1",
        },
      });

    case "preferreddatetimepageAction":
      return trackAction({
        name: "NCPA : Tele Doc : Consultation Date and Time",
        contextData: {
          ...teleDoctorStateContext,
          ...preferreddatetimepage,
          "metlife.content.ctadetail": "Next Button",
          "metlife.event.buttonclick": "1",
        },
      });
    case "confirmdetailspageAction":
      return trackAction({
        name: "NCPA : Tele Doc : Confirm Details",
        contextData: {
          ...teleDoctorStateContext,
          ...confirmdetailspage,
          "metlife.content.ctadetail": "Proceed to payment Button",
          "metlife.event.buttonclick": "1",
        },
      });

    case "appointmentpendingwithdoctorpageState":
      return trackState({
        name: "NCPA : Tele Doc : Appointment Pending with Doctor",
        contextData: {
          ...teleDoctorStateContext,
          ...appointmentpendingwithdoctorpage,
          "metlife.content.ctadetail": "Proceed to payment Button",
          "metlife.event.buttonclick": "1",
          "metlife.event.teleDoctorComplete": "1",
          "metlife.event.teleDoctorJourneyTime": time.toString(),
        },
      });

    default:
      return null;
  }
};

export { teleDoctorAnalytics };
