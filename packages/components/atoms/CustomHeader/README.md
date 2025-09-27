# Custommodal

## Installation

```
npm install @metlife-one/customheader

```

or

```
yarn  add  @metlife-one/customheader

```

## Usage

```
    <customheader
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
      //backgroundImg={require("./assets/bgHeader/appHeaderBgSmall.png")}
      //backgroundImg={require("./assets/bgHeader/appHeaderBgLarge.png")}
      //backgroundImg={require("./assets/gradient/GradientDark.png")}
      //backgroundImg={require("./assets/gradient/GradientWhite.png")}
      backgroundImg={require("./assets/lifecard/lifeCard.png")}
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
```

### Props Information

| Prop name               | Datatype | Description                                               | Sample Data                      |
| ----------------------- | -------- | --------------------------------------------------------- | -------------------------------- |
| headerType              | string   | to display various type of header layout                  | HeaderType.splash                |
|                         |          |                                                           | HeaderType.bgImg                 |
|                         |          |                                                           | HeaderType.home                  |
|                         |          |                                                           | HeaderType.descOneLineWfStep     |
|                         |          |                                                           | HeaderType.descTwoLineWfStep     |
|                         |          |                                                           | HeaderType.descOneLineNoStep     |
|                         |          |                                                           | HeaderType.descTwoLineNoStep     |
|                         |          |                                                           | HeaderType.descMinimalLineWfStep |
|                         |          |                                                           | HeaderType.descMinimalLineNoStep |
| bgImgSize               | enum     | to have layout size that can accomodate the image         | BGImageSize.small                |
|                         |          |                                                           | BGImageSize.medium               |
|                         |          |                                                           | BGImageSize.large                |
| splashImg               | image    | use when headerType=splash, image to display at           |                                  |
|                         |          | splash screen                                             |                                  |
| backgroundImg           | image    | use when headerType=bgImg, image to display as background |                                  |
| showCloseBtn            | bool     | to display close arrow                                    | true/false                       |
| closeHandler            | function | function to execute when close button is clicked          |                                  |
| showBackArrow           | bool     | to display back arrow                                     | true/false                       |
| backHandler             | function | function to execute when back button is clicked           |                                  |
| titleText               | string   | title text to be displayed in header                      |                                  |
| titleTextTheme          | enum     | choose between dark or light theme                        | Theme.dark/Theme.light           |
| stepTotal               | numeric  | number of total text, use at header that display step     | 10                               |
| stepCurrent             | numeric  | current step number, use at header that display step      | 1                                |
| stepText                | string   | step description to display, use at header that display   |                                  |
|                         |          | step                                                      |                                  |
| homeNotification        | string   | to show notification icon with or without unread red dot  | NotificationIcon.unread          |
|                         |          |                                                           | NotificationIcon.default         |
| homeNotificationHandler | function | function to execute when notification icon is clicked     |                                  |
| homeShowNotification    | bool     | to show or hide notification icon                         | true/false                       |
