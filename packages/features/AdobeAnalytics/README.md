# Documentation for Adobe Analytics Implementation in React Native

## Usage

- a sample way to build analytics folder scaffolding and usage is in src/sampleImplementation.js

```javascript
import { analyticsAction, analyticsState } from "@metlife-one/adobeanalytics";

analyticsState('<STRING NAME>', <CONTEXT DATA OBJECT>);
analyticsAction('<STRING NAME>', <CONTEXT DATA OBJECT>);
```

Naming <STRING NAME> will require sementic reasoning, for example for registration journey, it clearly identify that the registration button is clicked e.g "NCPA:Registration - Button Clicked"

<Context DATA OBJECT> is an object passed together for analytics data a sample is as below:

```javascript
const deviceLanguage =
  Platform.OS === "ios"
    ? NativeModules.SettingsManager.settings.AppleLocale ||
      NativeModules.SettingsManager.settings.AppleLanguages[0] //iOS 13
    : NativeModules.I18nManager.localeIdentifier;

const defaultStateContext = {
  "metlife.language": "en-us",
  "metlife.libraryversion": "React Native: 0.66",
  "metlife.platform": "web",
  "metlife.category": "marketing",
  "metlife.audience": "consumers",
  "metlife.region": "Asia",
  "metlife.country": "Nepal",
  "metlife.user.id": "",
  "metlife.user.status": "unauthenticated",
  "metlife.pagename": "",
  "metlife.content.previouspage": "",
};
```

More examples of contextData for analytics

```javascript
//Developer passed context dev to set dynamic values
const DevExampleContext = {
  //for state context
  "metlife.user.id": "",
  "metlife.user.status": "",
  "metlife.pagename": "",
  "metlife.content.previouspage": "",

  //add on for action context
  "metlife.content.ctadetail": "",

  //for starting journey
  "metlife.event.registrationStart": 1,
  //for ending journey
  "metlife.event.registrationComplete": 1,
};

//Example for state context
let initialStateContext = {
  "metlife.pagename": "NCPA:Homepage",
  "metlife.content.previouspage": "",
  "metlife.region": "Asia",
  "metlife.country": "Malaysia",
  "metlife.category": "marketing",
  "metlife.language": deviceLanguage,
  "metlife.audience": "consumers",
  "metlife.libraryversion": `React Native:${Platform.constants.reactNativeVersion.major}.${Platform.constants.reactNativeVersion.minor}`,
  "metlife.platform": Platform.OS,
  "metlife.user.status": "unauthenticated",
};
//Example for action context
let initialActionContext = {
  "metlife.pagename": "NCPA:Registration",
  "metlife.region": "Asia",
  "metlife.country": "malaysia",
  "metlife.category": "marketing",
  "metlife.language": deviceLanguage,
  "metlife.audience": "consumers",
  "metlife.libraryversion": `React Native:${Platform.constants.reactNativeVersion.major}.${Platform.constants.reactNativeVersion.minor}`,
  "metlife.platform": Platform.OS,
  "metlife.content.previouspage": "",
  "metlife.user.id": "",
  "metlife.user.status": "unauthenticated", //For logged in user = authenticated, nonlogin = unauthenticated
  "metlife.content.ctadetail": "",
  "metlfie.event.buttonclick": 1,
};
```

- each key:value fields has corresponding values to be associated with, e.g "metlife.user.id" : "uuid for user (\***\*MUST NOT BE A PERSONAL IDENTIFIER\*\***)" personal identifiers are private user information such as phone number or address[^1].

### initalizing the state can be done in a useEffect on render depencency

```javascript
  useEffect(() => {
    analyticsState("<NAME>", <CONTEXT DATA OBJECT>);
  }, []);
```

### firing an action can be done in a click handler

```javascript
<Text
  onPress={() => {
    analyticsAction("<NAME BUTTON CLICKED>", {
      ...ContextData,
      "metlife.content.ctadetail": "Button",
    });
  }}
>
  BUTTON
</Text>
```

- each action with an event should have the "metlife.content. ctadetail":"<LINK NAME>" combined together with the context data.
  a reference on each context data shape can be found in src/analyticsInitialize.js. As in most scenarios the difference between action context and state context is the addition if ctadetail , speading the object could be efficient for implementation.

#### Ensure naming for pagename and content.previouspage is consistent with screens to be shown to business analyst (or have a common understanding or what the data is showing)

### Sample implementation

```javascript
...
import { View, Text } from "react-native";
import React, { useEffect } from "react";
import { analyticsAction, analyticsState } from "@metlife-one/adobeanalytics";
...

const contextStateData = {
    "metlife.pagename":"App Homepage"
}

const contextActionData = {
    ...contextStateData,
    "metlife.event.ctadetail":"PRESS ME TO FIRE ANALYTICS",
    "metlife.event.buttonclick":1
}


useEffect(()=>{
analyticsState('Homepage', contextStateData)
},[])

const clickHandler = ()=>{
    analyticsAction('PRESS ME TO FIRE ANALYTICS text pressed', contextActionData)
}

const Homepage = ()=>{
    return (
        <View>
            <Text>THIS IS A HOMEPAGE</Text>
            <Text onPress={clickHandler}>PRESS ME TO FIRE ANALYTICS</Text>
        </View>
    )
}
```
