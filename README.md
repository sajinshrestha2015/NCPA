# Introduction
Source code for Nepal MetLife One + 360H.  Code is organized as monorepo.

# Getting Started
## Pre-requisites
- Install nodejs > 14
- Install yarn

## 1. Installation process
1. Clone repo to local
2. Change to project root.
3. Run `yarn install` to install all the dependencies.
4. Change to packages/ncpamobile/ios folder
5. Run 'pod install' to install iOS pod dependencies
6. Change to packages/ncpamobile folder
7. Run 'yarn ios --device' to run on physical iOS device
8. Run 'yarn ios' to run on XCode simulator
9. Run `yarn android:start` to start the android emulator.
10. If you run on physical iOS device, you must first run 'yarn binah:on' in packages/ncpamobile folder
11. If you run on XCode simulator, you must then run 'yarn binah:off'. Binah is turned off by default when you cloned from repo
12. Binah can only run on physical devices

## Binah Scanning Prerequisites

* Make sure you're in a bright environment
* Make sure you've Internet connection (4G/5G or Wifi)
* Make sure your device’s battery is at least 30%
* Make sure your device is not overheating; if you’ve many apps running in the background, please Kill them
* Do not enable battery saver mode, especially on mid & low tier phones
* After multiple scans if your device feels hot, pls wait a few min in between scans
* For Android, make sure the model’s Geekbench single core score is at least 300. Minimum 500 is the recommended score
* For iPhone, make sure it’s at least iPhone 8 model
* If scan still won’t start after doing all the above & your phone meets the minimum requirements, turn off your phone for 2 hours and then try again


## 2. Software dependencies
## 3. Latest releases
## 4. API references
<br>

# Build and Test
TODO: Describe and show how to build your code and run the tests.

# Contribute
TODO: Explain how other users and developers can contribute to make your code better.

If you want to learn more about creating good readme files then refer the following[guidelines](https://docs.microsoft.com/en-us/azure/devops/repos/git/create-a-readme?view=azure-devops). You can also seek inspiration from the below readme files:
- [ASP.NET Core](https://github.com/aspnet/Home)
- [Visual Studio Code](https://github.com/Microsoft/vscode)
- [Chakra Core](https://github.com/Microsoft/ChakraCore)
