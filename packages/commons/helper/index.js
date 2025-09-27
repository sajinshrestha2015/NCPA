import { Edge, ExperienceEvent } from "@adobe/react-native-aepedge";
import { Platform } from "react-native";
import { Toast } from "react-native-toast-notifications";
const capitalizeFirstLetterInWords = (str) =>
  str
    ? str
        .split(" ")
        .map((s) => s.charAt(0).toUpperCase() + s.substring(1))
        .join(" ")
    : str;

const thousandsSeparatorDigit = (val = 0) => {
  const parsedNumber =
    typeof val === "string" ? parseInt(val) : typeof val === "number" ? val : 0;
  return parsedNumber.toLocaleString("en-US");
};

const sumOfArray = (array, type) => {
  if (Array.isArray(array) && typeof type === "string") {
    return array.reduce((accumulator, value) => {
      return accumulator + value[type];
    }, 0);
  } else {
    return 0;
  }
};

const xdmEdgeSendEvent = (
  data = {
    eventType: "interactions", //views
    cta: "",
    currentPage: "home/visit a doctor/np one",
    previousPage: "home",
    profile: profile,
    type: "other", //<other/download/exit>
    errorMessage: undefined,
    experienceObj: false,
    formName: false,
    // _experience: {
    //   analytics: {
    //     event301to400: {
    //       event307: {
    //         value: 1,
    //       },
    //     },
    //   },
    // },
  }
) => {
  try {
    const xdmData = {
      eventType:
        data?.eventType == "interactions"
          ? "web.webInteraction.linkClicks"
          : "web.webpagedetails.pageViews",
      web:
        data?.eventType == "interactions"
          ? {
              webInteraction: {
                name: data?.cta,
                type: data?.type,
                linkClicks: {
                  value: "1",
                },
              },
            }
          : {
              webPageDetails: {
                name: data?.currentPage,
                pageViews: {
                  value: "1",
                },
              },
            },
      ...(data?.experienceObj ? data?.experienceObj : {}),
      _metlifeglobal: {
        pageInfo: {
          ...(data?.eventType == "interactions"
            ? data?.errorMessage
              ? { errorMessage: data?.errorMessage }
              : {
                  eventName: "buttonclick",
                  ctaName: `${data?.cta} - ${data?.currentPage}`,
                }
            : {}),
          pageName: data?.currentPage,
          platform: Platform.OS,
          previousPage: data?.previousPage,
          ...(data?.formName == false ? {} : { formName: data?.formName }),
          region: "Asia",
          country: "Nepal",
          category: "marketing",
          language: "en-us",
          audience: "consumers",
          libraryVersion: "PhoneGap4.7",
        },
        userInfo: {
          mcid: data?.profile?.analyticsVisitorId
            ? data?.profile?.analyticsVisitorId
            : "",
          status:
            data?.profile == undefined ? "unauthenticated" : "authenticated",
        },
      },
    };
    let experienceEvent = new ExperienceEvent(xdmData);
    if (Edge && Edge.sendEvent) {
      __DEV__ &&
        Edge.sendEvent(experienceEvent)
          .then((v) => {
            try {
              Toast.show(
                `eventType: ${data.eventType}
          currentPage: ${xdmData?._metlifeglobal?.pageInfo?.pageName}
          previousPage: ${xdmData?._metlifeglobal?.pageInfo?.previousPage}${
                  data?.cta ? "\ncta: " + data?.cta : ""
                }${data?.type ? "\ntype: " + data?.type : ""}${
                  data?.errorMessage
                    ? "\nerrorMessage: " + data?.errorMessage
                    : ""
                }
          mcid: ${xdmData?._metlifeglobal?.userInfo?.mcid}
                        `,
                {
                  type: "normal",
                  placement: "top",
                  duration: 30000,
                  offset: 15,
                  animationType: "slide-in",
                  onPress: () => {
                    Toast.hideAll();
                  },
                }
              );
            } catch (e) {
              alert("err");
              __DEV__ && console.log(e, "-----asdfadsf");
            }
            __DEV__ &&
              console.log(
                `_____ADOBE DATA SENT____
                      eventType : ${xdmData?.eventType}
                      cta : ${data?.cta}
                      currentPage : ${
                        xdmData?._metlifeglobal?.pageInfo?.pageName
                      }
                      previousPage : ${
                        xdmData?._metlifeglobal?.pageInfo?.previousPage
                      }
                      platform : ${xdmData?._metlifeglobal?.pageInfo?.platform}
                      errorMessage: ${
                        data?.errorMessage ? data?.errorMessage : undefined
                      }
                      type : ${data?.type}
                      mcid : ${xdmData?._metlifeglobal?.userInfo?.mcid}
                      status : ${xdmData?._metlifeglobal?.userInfo?.status}
                      \n`,
                xdmData,
                JSON.stringify(xdmData?.eventType),
                JSON.stringify(xdmData?.web),
                JSON.stringify(xdmData?._metlifeglobal?.pageInfo),
                JSON.stringify(xdmData?._metlifeglobal?.userInfo)
              );
          })
          .catch((err) => {
            __DEV__ && console.log("error", err);
          });
    } else {
    }
  } catch (e) {
    // __DEV__ && console.log("error", e);
  }
};

export {
  capitalizeFirstLetterInWords,
  thousandsSeparatorDigit,
  sumOfArray,
  xdmEdgeSendEvent,
};
