import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import Header, {
  HeaderType,
  BGImageSize,
  Theme,
  NotificationIcon,
} from "../src/Header";

describe("Header test cases", () => {
  test("expect test case", () => {
    expect(5).toBe(5);
  });

  test("render component ", () => {
    render(
      <Header
        //headerType={HeaderType.splash}
        //splashImg={require("./assets/splash/splash.png")}
        //headerType={HeaderType.bgImg} //"bgImg"
        //bgImgSize={BGImageSize.large} //"large"
        //bgImgSize={BGImageSize.medium} //"medium"
        bgImgSize={BGImageSize.small} //"small"
        showBackArrow={true}
        showCloseBtn={false}
        closeHandler={() => {
          __DEV__ && console.log("do closeHandler");
        }}
        backHandler={() => {
          __DEV__ && console.log("do backHandler");
        }}
        titleText="Become agent"
        backgroundImg={require("./assets/bgHeader/appHeaderBgSmall.png")}
        //backgroundImg={require("./assets/bgHeader/appHeaderBgLarge.png")}
        //backgroundImg={require("./assets/gradient/GradientDark.png")}
        //backgroundImg={require("./assets/gradient/GradientWhite.png")}
        //backgroundImg={require("./assets/lifecard/lifeCard.png")}
        //backgroundImg={require("./assets/becomeAgent/becomeAgent.png")}
        headerType={HeaderType.home} //"home"
        homeShowNotification={true}
        homeNotification={NotificationIcon.unread}
        //homeNotificationHandler={() => {
        //  __DEV__ && console.log("do homeNotificationHandler");
        //}}
        //headerType={HeaderType.descOneLineWfStep} //"descOneLineWfStep"
        //headerType={HeaderType.descTwoLineWfStep} //"descTwoLineWfStep"
        //headerType={HeaderType.descOneLineNoStep} //"descOneLineNoStep"
        //headerType={HeaderType.descTwoLineNoStep} //"descTwoLineNoStep"
        //headerType={HeaderType.descMinimalLineWfStep} //"descMinimalLineWfStep"
        //headerType={HeaderType.descMinimalLineNoStep} //"descMinimalLineNoStep"
        stepTotal={5}
        stepCurrent={1}
        stepText="ghjkjhgjkuyghjkuhgbjkhgvbnjhgvbnjkuhgvbn"
        titleTheme={Theme.light} //"light"
      />
    );
  });

  test("Snapshot Testing", () => {
    const cInput = render(
      <Header
        //headerType={HeaderType.splash}
        //splashImg={require("./assets/splash/splash.png")}
        //headerType={HeaderType.bgImg} //"bgImg"
        //bgImgSize={BGImageSize.large} //"large"
        //bgImgSize={BGImageSize.medium} //"medium"
        bgImgSize={BGImageSize.small} //"small"
        showBackArrow={true}
        showCloseBtn={false}
        closeHandler={() => {
          __DEV__ && console.log("do closeHandler");
        }}
        backHandler={() => {
          __DEV__ && console.log("do backHandler");
        }}
        titleText="Become agent"
        backgroundImg={require("./assets/bgHeader/appHeaderBgSmall.png")}
        //backgroundImg={require("./assets/bgHeader/appHeaderBgLarge.png")}
        //backgroundImg={require("./assets/gradient/GradientDark.png")}
        //backgroundImg={require("./assets/gradient/GradientWhite.png")}
        //backgroundImg={require("./assets/lifecard/lifeCard.png")}
        //backgroundImg={require("./assets/becomeAgent/becomeAgent.png")}
        headerType={HeaderType.home} //"home"
        homeShowNotification={true}
        homeNotification={NotificationIcon.unread}
        //homeNotificationHandler={() => {
        //  __DEV__ && console.log("do homeNotificationHandler");
        //}}
        //headerType={HeaderType.descOneLineWfStep} //"descOneLineWfStep"
        //headerType={HeaderType.descTwoLineWfStep} //"descTwoLineWfStep"
        //headerType={HeaderType.descOneLineNoStep} //"descOneLineNoStep"
        //headerType={HeaderType.descTwoLineNoStep} //"descTwoLineNoStep"
        //headerType={HeaderType.descMinimalLineWfStep} //"descMinimalLineWfStep"
        //headerType={HeaderType.descMinimalLineNoStep} //"descMinimalLineNoStep"
        stepTotal={5}
        stepCurrent={1}
        stepText="ghjkjhgjkuyghjkuhgbjkhgvbnjhgvbnjkuhgvbn"
        titleTheme={Theme.light} //"light"
      />
    ).toJSON();

    expect(cInput).toMatchSnapshot();
  });
});
