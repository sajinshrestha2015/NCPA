# binah-react-native-sdk

## Setup

### Install project's dependencies:
`npm install`

### Install Dev App dependencies:
* `cd dev_app`
* `npm install`
* `npx pod-install`

### Download the native SDK internal version (with developer options, logs, etc..)
* In Leapp connect to binah-prd
* iOS: `make prepare-ios-dev`
* Android: `make prepare-android-dev`

**Note** - In order to use the production native SDK use: `make prepare-ios` && `make prepare-android`.


## Run iOS app:
Using XCode:
* Open: `dev_app/ios/DevApp.xcworkspace`
* Run

Using Commandline:
* `cd dev_app`
* `npm run ios`


## Run Android app:
Using Android Studio:
* Open `dev_app/android/` folder in Android Studio
* Run

Using Commandline:
* `cd dev_app`
* `npm run android`

