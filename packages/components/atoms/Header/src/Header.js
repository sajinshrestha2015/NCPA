import { red } from "@metlife-one/assets";
import { StatusBar } from "@metlife-one/statusbar";
import React from "react";
import {
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import appBackground from "../assets/background/AppBackground.png";
import back from "../assets/icons/back/BackBlack.png";
import backWhite from "../assets/icons/back/BackWhite.png";
import close from "../assets/icons/close/CloseBlack.png";
import closeWhite from "../assets/icons/close/CloseWhite.png";
import notifcationBlue from "../assets/notification/NotificationBlue.png";
import notificationBlueUnread from "../assets/notification/NotificationBlueUnread.png";
import notifcationWhite from "../assets/notification/notificationWhite.png";
import notificationWhiteUnread from "../assets/notification/NotificationWhiteUnread.png";
import Logo from "../assets/splash/Logo.png";
import singlePerson from "../assets/user/SinglePerson.png";
import singlePersonBlue from "../assets/user/SinglePersonBlue.png";
import style from "./Header.styles";
import LinearGradient from "react-native-linear-gradient";
import { HeaderContent } from "./layout/HeaderContent";

export const HeaderHeight = {
  Half: "Half",
  TwoThird: "TwoThird",
  Dynamic: "Dynamic",
};

export const HeaderType = {
  splash: "splash",
  bgImg: "bgImg",
  home: "home",
  descOneLineWfStep: "descOneLineWfStep",
  descTwoLineWfStep: "descTwoLineWfStep",
  descOneLineNoStep: "descOneLineNoStep",
  descTwoLineNoStep: "descTwoLineNoStep",
  descMinimalLineWfStep: "descMinimalLineWfStep",
  descMinimalLineNoStep: "descMinimalLineNoStep",
};

export const BGImageSize = {
  small: "small",
  medium: "medium",
  large: "large",
};

export const Theme = {
  light: "light",
  dark: "dark",
};

export const NotificationIcon = {
  unread: "unread",
  default: "",
};

const Header = ({
  testID = "header",
  headerType = "",

  splashImg,
  backgroundImg = appBackground,
  imageHeight = HeaderHeight.Dynamic,
  bgImgSize = "", // TODO: To remove after finish refactor.  Legacy paramater.  Not use

  showCloseBtn, // TODO: To remove after finish refactor.  Legacy paramater.  Not use
  closeHandler, // TODO: To remove after finish refactor.  Legacy paramater.  Not use

  showBackArrow, // TODO: To remove after finish refactor.  Legacy paramater.  Not use
  backHandler, // TODO: To remove after finish refactor.  Legacy paramater.  Not use

  titleText, // TODO: To remove after finish refactor.  Legacy paramater.  Not use
  titleTheme,

  stepTotal = 0, // TODO: To remove after finish refactor.  Legacy paramater.  Not use
  stepCurrent = 0, // TODO: To remove after finish refactor.  Legacy paramater.  Not use
  stepText = "", // TODO: To remove after finish refactor.  Legacy paramater.  Not use

  homeNotification = "", // TODO: To remove after finish refactor.  Legacy paramater.  Not use
  homeNotificationHandler, // TODO: To remove after finish refactor.  Legacy paramater.  Not use
  homeShowNotification, // TODO: To remove after finish refactor.  Legacy paramater.  Not use

  // HeaderContent props - START
  title,
  theme,
  showBack = false,
  onBack,
  showClose = false,
  onClose,
  showExpanded = false,
  expandedTitle,
  expandedStepText,
  // HeaderContent props - END

  children,
}) => {
  const isHeaderWfDesc = () => {
    return isHeaderWfDescNormal() || isHeaderWfDescMinimal();
  };

  const isHeaderWfDescNormal = () => {
    if (
      headerType === HeaderType.descOneLineWfStep ||
      headerType === HeaderType.descTwoLineWfStep ||
      headerType === HeaderType.descOneLineNoStep ||
      headerType === HeaderType.descTwoLineNoStep
    ) {
      return true;
    }

    return false;
  };

  const isHeaderWfDescMinimal = () => {
    if (
      headerType === HeaderType.descMinimalLineWfStep ||
      headerType === HeaderType.descMinimalLineNoStep
    ) {
      return true;
    }

    return false;
  };

  const getHeaderWrapperType = () => {
    if (headerType === HeaderType.home || isHeaderWfDesc()) {
      return headerType;
    } else {
      if (bgImgSize === BGImageSize.medium) {
        return BGImageSize.medium;
      } else if (bgImgSize === BGImageSize.large) {
        return BGImageSize.large;
      } else {
        return BGImageSize.small;
      }
    }
  };

  const getHeaderType = () => {
    return headerType;
  };

  const getCloseImg = () => {
    if (showCloseBtn) {
      if (titleTheme === Theme.light) {
        return closeWhite;
      } else if (titleTheme === Theme.dark) {
        return close;
      }
    }

    return "";
  };

  const getNotificationImg = () => {
    if (homeShowNotification) {
      if (homeNotification === NotificationIcon.unread) {
        if (titleTheme === Theme.light) {
          return notificationWhiteUnread;
        } else if (titleTheme === Theme.dark) {
          return notificationBlueUnread;
        }
      } else {
        if (titleTheme === Theme.light) {
          return notifcationWhite;
        } else if (titleTheme === Theme.dark) {
          return notifcationBlue;
        }
      }
    }
    return "";
  };

  const getUserImg = () => {
    if (titleTheme === Theme.light) {
      return singlePerson;
    } else if (titleTheme === Theme.dark) {
      return singlePersonBlue;
    }
  };

  const getBackImg = () => {
    if (showBackArrow) {
      if (titleTheme === Theme.light) {
        return backWhite;
      } else if (titleTheme === Theme.dark) {
        return back;
      }
    }

    return "";
  };

  const renderContent = () => {
    return (
      <>
        <HeaderContent
          title={title}
          theme={theme}
          showBack={showBack}
          onBack={onBack}
          showClose={showClose}
          children={children}
        ></HeaderContent>
      </>
    );
  };

  const renderHeaderForHome = () => {
    return (
      <>
        <StatusBar />
        <View style={[style.container, style.border]}>
          <ImageBackground
            source={backgroundImg ? backgroundImg : {}}
            resizeMode="cover"
            style={{ ...style.image(imageHeight) }}
          >
            {imageHeight === HeaderHeight.Half ? (
              <LinearGradient
                colors={[
                  "rgba(0, 0, 0, 0.9)",
                  "rgba(0, 0, 0, 0)",
                  "rgba(0, 0, 0, 0)",
                  "rgba(0, 0, 0, 0)",
                ]}
                style={{ flex: 1, justifyContent: "center" }}
              >
                <View style={style.content(imageHeight)}>
                  {renderContent()}
                </View>
              </LinearGradient>
            ) : (
              <View style={style.content(imageHeight)}>{renderContent()}</View>
            )}
          </ImageBackground>
        </View>
      </>
    );
  };

  const renderLegacyHeader = () => {
    return (
      <>
        <StatusBar />
        <View style={style.centered_view}>
          <ImageBackground
            source={getHeaderType() === HeaderType.splash ? {} : backgroundImg}
            resizeMode="cover"
            style={style.bgImage}
          >
            <View
              style={[
                style.header_wrapper,
                style[`header_wrapper_${getHeaderWrapperType()}`],
                headerType === HeaderType.splash
                  ? style.backgroundColor_white
                  : style.backgroundColor_transparent,
              ]}
            >
              <View
                style={[
                  style.titleContainer,
                  headerType === HeaderType.splash
                    ? style.backgroundColor_white
                    : style.backgroundColor_transparent,
                ]}
              >
                {getHeaderType() == HeaderType.home && (
                  <Image source={getUserImg()} style={style.userIcon} />
                )}
                {getHeaderType() != HeaderType.splash &&
                  getHeaderType() != HeaderType.home && (
                    <TouchableOpacity
                      testID={testID}
                      accessibilityLabel={testID}
                      onPress={backHandler}
                    >
                      <Image source={getBackImg()} style={style.closeIcon} />
                    </TouchableOpacity>
                  )}
                {getHeaderType() != HeaderType.splash && (
                  <View
                    style={[
                      style.titleTextContainer,
                      style[`titleTextContainer_${getHeaderWrapperType()}`],
                    ]}
                  >
                    {isHeaderWfDesc() ? (
                      <Text
                        style={[
                          style.mTitle,
                          style[`mTitle_${getHeaderWrapperType()}`],
                          titleTheme == Theme.light
                            ? style.theme_light
                            : style.theme_dark,
                        ]}
                      >
                        {titleText}
                      </Text>
                    ) : isHeaderWfDescMinimal() ? (
                      <View>
                        {headerType != "descMinimalLineNoStep" && (
                          <Text
                            style={[
                              style.step,
                              style.step_minimal,
                              titleTheme == Theme.light
                                ? style.theme_light
                                : style.theme_dark,
                            ]}
                          >
                            {stepCurrent}/{stepTotal}
                          </Text>
                        )}
                        <Text
                          style={[
                            style.stepDesc,
                            style.stepDesc_descMinimal,
                            titleTheme == Theme.light
                              ? style.theme_light
                              : style.theme_dark,
                          ]}
                        >
                          {stepText}
                        </Text>
                      </View>
                    ) : (
                      <View></View>
                    )}
                  </View>
                )}
                {getHeaderType() === HeaderType.splash && (
                  <View style={style.titleImageContainer}>
                    <Image style={style.imgTitle} source={Logo} />
                  </View>
                )}

                {getHeaderType() != HeaderType.splash &&
                  getHeaderType() != HeaderType.home && (
                    <TouchableOpacity onPress={closeHandler}>
                      <Image source={getCloseImg()} style={style.closeIcon} />
                    </TouchableOpacity>
                  )}
                {getHeaderType() == HeaderType.home && (
                  <TouchableOpacity
                    onPress={
                      homeShowNotification ? homeNotificationHandler : () => {}
                    }
                  >
                    <Image
                      source={getNotificationImg()}
                      style={style.notificationIcon}
                    />
                  </TouchableOpacity>
                )}
              </View>
              {isHeaderWfDescNormal() && (
                <View style={style.stepOneTwoLine}>
                  {headerType != "descOneLineNoStep" &&
                    headerType != "descTwoLineNoStep" && (
                      <Text
                        style={[
                          style.step,
                          style.step_normal,
                          titleTheme == Theme.light
                            ? style.theme_light
                            : style.theme_dark,
                        ]}
                      >
                        {stepCurrent}/{stepTotal}
                      </Text>
                    )}
                  <Text
                    style={[
                      style.stepDesc,
                      style[`stepDesc_${getHeaderWrapperType()}`],
                      titleTheme == Theme.light
                        ? style.theme_light
                        : style.theme_dark,
                    ]}
                    multiline={headerType === "twoLineWfStep" ? true : false}
                  >
                    {stepText}
                  </Text>
                </View>
              )}
            </View>
          </ImageBackground>
          {getHeaderType() == HeaderType.splash && splashImg && (
            <Image source={splashImg} style={style.splashImg} />
          )}
        </View>
      </>
    );
  };

  if (headerType === HeaderType.home) return renderHeaderForHome();
  else
    return renderLegacyHeader(
      testID,
      headerType,

      splashImg,
      backgroundImg,
      bgImgSize,

      showCloseBtn,
      closeHandler,

      showBackArrow,
      backHandler,

      titleText,
      titleTheme,

      stepTotal,
      stepCurrent,
      stepText,

      homeNotification,
      homeNotificationHandler,
      homeShowNotification,

      children
    );
};

export default Header;
