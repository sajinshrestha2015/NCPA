// export const BinahCamera = () => {};

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Alert,
  AppState,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import { PERMISSIONS, RESULTS, check, request } from "react-native-permissions";
import { Image, Dimensions, BackHandler } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useIsFocused } from "@react-navigation/native";
import { HeaderInnerPage } from "@metlife-one/header";
import styles from "./BinahCamera.style";
// import {
//   SessionState,
//   SessionBuilder,
//   VitalSignTypes,
//   useSessionState,
//   useSessionWarnings,
//   useSessionErrors,
//   HealthMonitorException,
//   useFinalResults,
//   useVitalSigns,
//   useEnabledVitalSigns,
//   useLicenseInfo,
// } from "binah-react-native-sdk";
// import { healthMonitorManager } from "binah-react-native-sdk";
// import {
//   BinahListener,
//   useImages,
//   ImageValidity,
// } from "binah-react-native-sdk";
import { CameraPreview } from "../shared/components";
import { hearticon, o2icon, error as errorIcon } from "../assets";
import { useAuth } from "@metlife-apac/react-hooks";
import axios from "axios";
import Config from "react-native-config";
import { Svg, Circle, Defs, LinearGradient, Stop } from "react-native-svg";
import { Modal } from "@metlife-one/modal";
import { MetLifeButton } from "@metlife-one/button";
import KeepAwake from "react-native-keep-awake";
import { RNHoleView } from "react-native-hole-view";
import { xdmEdgeSendEvent } from "../../../../commons/helper";
import { BinahHoleView, InstructionPortion, Tabk, WarningCodes } from "./Tabk";
import { COLORS } from "@metlife-one/colors";

const API_ENDPOINT = Config.API_URL + "/health-risk-assessment/scan";

export const BinahCamera = ({ route, navigation }) => {
  const scanningTime = 60;
  const MEASUREMENT_DURATION = scanningTime;
  const ScreenActiveState = {
    ACTIVE: "ACTIVE",
    INACTIVE: "INACTIVE",
  };
  const binahLicenseKey = "433DD4-48CC33-4737B0-648516-2906DA-45DC91";
  const screenWidth = Dimensions.get("screen").width;
  const screenHeight = Dimensions.get("screen").height;
  const strokeWidth = 15;
  const { profile } = useAuth();
  const { type } = route.params;
  const isFocused = useIsFocused();
  const manager = useRef();
  //const session = useRef();
  // const vitalSignsListener = useRef(BinahListener);
  // const vitalSignsResultsListener = useRef(BinahListener);
  // const vitalSignsWarningListener = useRef(BinahListener);
  // const vitalSignsErrorListener = useRef(BinahListener);
  // const vitalSignsStateListener = useRef(BinahListener);
  //const [enabledVitalSigns, setEnabledVitalSigns] = useState();
  const [offlineMeasurements, setOfflineMeasurements] = useState();
  const [heartRate, setHeartRate] = useState();
  const [oxygenSaturation, setOxygenSaturation] = useState();
  const [screenInstruction, setScreenInstruction] = useState();
  const [screenInstructionTitle, setScreenInstructionTitle] = useState();
  const [healthManagerActive, setHealthManagerActive] = useState();
  const [healthManagerError, setHealthManagerError] = useState();
  const [healthStats, setHealthStats] = useState();
  const [count, setCount] = useState(0);
  const [progress, setProgress] = useState(0);
  const [scanningCount, setScanningCount] = useState(0);
  //const [sessionState, setSessionState] = useState();
  const [showErrModal, setShowErrModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [scanAgain, setScanAgain] = useState(false);
  const [scanPaused, setScanPaused] = useState(true);
  const [scanTimerCount, setScanTimerCount] = useState();
  const [warningCode, setWarningCode] = useState();
  const [lastWarningCode, setLastWarningCode] = useState();
  const [errorCode, setErrorCode] = useState();
  const [exception, setException] = useState();
  //const [circularProgressColor, setCircularProgressColor] = useState();
  const [errIconVisibility, setErrIconVisibility] = useState(false);
  const [lastVitalSignsTimeStamp, setLastVitalSignsTimeStamp] = useState();
  const intervalRef = useRef(null);
  const intervalRefC = useRef(null);
  const instructionDetecting = "Detecting...";
  const instructionFaceTitle = "Scanning...";
  const instructionFingerTitle = "Scanning...";
  const instructionCompleting = "Completing...";
  const instructionFaceTitleWarn = "Movement Detected";
  const instructionFingerTitleWarn = "Movement Detected";
  const instructionFaceTitleError = "No face was recognized";
  const instructionFingerTitleError = "No fingerprint was recognized";
  const instructionFaceTitleOrientationWarn = "Invalid Orientation";

  const instructionFace =
    "Hold your posture until scanning is complete. This process takes about 1 minute.";
  const instructionFinger =
    "Keep your index finger on the camera until the scanning is complete. This process takes about 1 minute.";
  const instructionFaceWarn =
    "Please stay still and keep your face in the camera frame during the scan.";
  const instructionFingerWarn =
    "Please make sure that your finger is completely cover the relevant rear camera during the scan.";
  const instructionFaceError =
    "Please check if your camera lens is clean, and make sure your face is within the circle when scanning.";
  const instructionFingerError =
    "Please check if you are using the rear camera, and make sure the camera lens is clean when you scan your fingerprint.";
  const instructionFaceOrientationWarn =
    "Please keep your phone straight during the scanning process.";

  const finalResults = useFinalResults();
  const sessionState = useSessionState();
  const warning = useSessionWarnings();
  const error = useSessionErrors();
  const enabledVitalSigns = useEnabledVitalSigns();
  const licenseInfo = useLicenseInfo();
  const vitalSign = useVitalSigns();
  const duringPermissionsCheck = useRef(false);
  const warningTimeout = useRef();
  const insets = useSafeAreaInsets();
  const session = useRef();
  const [warningMessage, setWarningMessage] = useState();
  const [screenActiveState, setScreenActiveState] = useState(
    ScreenActiveState.ACTIVE
  );
  const imageData = useImages();
  useEffect(() => {
    let timeoutVar = null;
    if (screenInstructionTitle == instructionFaceTitleError) {
      timeoutVar = setTimeout(() => {
        terminateMeasurement();
        setShowErrModal(true);
        setErrIconVisibility(true);
        clearTimer();
        clearCircular();
      }, 5000);
    }
    return () => {
      clearTimeout(timeoutVar);
    };
  }, [screenInstructionTitle]);
  useEffect(() => {
    if (!imageData || imageData.imageValidity == ImageValidity.VALID) {
      setScreenInstructionTitle(instructionFaceTitle);
      setErrIconVisibility(false);
      setScreenInstruction(instructionFace);
    } else {
      setErrIconVisibility(true);
      switch (imageData?.imageValidity) {
        case ImageValidity.INVALID_DEVICE_ORIENTATION:
          // setImageValidity("Invalid Orientation");
          setScreenInstructionTitle(instructionFaceTitleOrientationWarn);
          setScreenInstruction(instructionFaceOrientationWarn);
          break;
        case ImageValidity.INVALID_ROI:
          // setImageValidity("No face was recognized");
          setScreenInstructionTitle(instructionFaceTitleError);
          setScreenInstruction(instructionFaceWarn);
          break;
        case ImageValidity.TILTED_HEAD:
          // setImageValidity("Tilted Head");
          setScreenInstructionTitle("Tilted Head");
          setScreenInstruction("Please keep your head straight");
          break;
        case ImageValidity.FACE_TOO_FAR:
          // setImageValidity("You are Too Far");
          setScreenInstructionTitle("You are Too Far");
          setScreenInstruction("Please come closer to camera");
          break;
        case ImageValidity.UNEVEN_LIGHT:
          // setImageValidity("Uneven Lighting");
          setScreenInstructionTitle("Uneven Lighting");
          setScreenInstruction("Please use better white lighting");
          break;
      }
    }
  }, [imageData?.imageValidity]);
  useEffect(() => {
    if (!vitalSign) {
      return;
    }

    if (vitalSign.type == VitalSignTypes.OXYGEN_SATURATION) {
      setOxygenSaturation(vitalSign.value + "%");
    }

    if (vitalSign.type == VitalSignTypes.PULSE_RATE) {
      setHeartRate(vitalSign.value + " bpm");
    }
  }, [vitalSign]);

  useEffect(() => {
    screenActiveState === ScreenActiveState.ACTIVE
      ? init()
      : terminateMeasurement();
  }, [screenActiveState]);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (appState) => {
      if (appState === "active" && !session.current) {
        setScreenActiveState(ScreenActiveState.ACTIVE);
      } else if (appState === "background" && !duringPermissionsCheck.current) {
        setScreenActiveState(ScreenActiveState.INACTIVE);
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      setScreenActiveState(ScreenActiveState.ACTIVE);
      return () => {
        terminateMeasurement();
        setScreenActiveState(ScreenActiveState.INACTIVE);
      };
    }, [])
  );

  useEffect(() => {
    if (
      sessionState === SessionState.STARTING ||
      sessionState === SessionState.PROCESSING
    ) {
      KeepAwake.activate();
    } else {
      KeepAwake.deactivate();
    }

    if (sessionState === SessionState.MEASURING) {
      if (type === "face") {
        setScreenInstructionTitle(instructionFaceTitle);
        setScreenInstruction(instructionFace);
      } else {
        setScreenInstructionTitle(instructionFingerTitle);
        setScreenInstruction(instructionFinger);
      }
    }
    __DEV__ &&
      console.log(SessionState.READY, sessionState, "SessionState.READY");
    if (sessionState === SessionState.READY) {
      setTimeout(() => {
        startToMeasure();
      }, 1000); // delay time in milliseconds
    }
  }, [sessionState]);

  useEffect(() => {
    // __DEV__ && console.log("Warnings", warning);
    if (!warning || warningMessage) {
      return;
    }
    showError(warning);
    setWarningMessage(`Warning: ${warning?.code}`);
    warningTimeout.current && clearTimeout(warningTimeout.current);
    warningTimeout.current = setTimeout(() => {
      setWarningMessage(undefined);
      warningTimeout.current = undefined;
    }, 3000);
  }, [warning]);

  useEffect(() => {
    __DEV__ && console.log("Errors", error);
    if (error) {
      showError(error);
    }
  }, [error]);

  useEffect(() => {
    if (enabledVitalSigns) {
      __DEV__ &&
        console.log(
          `Pulse Rate Enabled: ${enabledVitalSigns.isEnabled(
            VitalSignTypes.PULSE_RATE
          )}`
        );
    }
  }, [enabledVitalSigns]);

  useEffect(() => {
    if (licenseInfo) {
      // __DEV__ && console.log(
      //   `License Activation ID: ${licenseInfo.activationInfo.activationId}`
      // );

      if (licenseInfo.offlineMeasurements) {
        // __DEV__ && console.log(
        //   `License Offline Measurements: ${licenseInfo.offlineMeasurements.totalMeasurements}/
        //           ${licenseInfo.offlineMeasurements.remainingMeasurements}`
        // );
      }
    }
  }, [licenseInfo]);

  useEffect(() => {
    if (finalResults) {
      const pr =
        finalResults.getResult(VitalSignTypes.PULSE_RATE)?.value ?? "N/A";
      const meanRRI =
        finalResults.getResult(VitalSignTypes.MEAN_RRI)?.value ?? "N/A";
      const rr =
        finalResults.getResult(VitalSignTypes.RESPIRATION_RATE)?.value ?? "N/A";
      const oxySaturation =
        finalResults.getResult(VitalSignTypes.OXYGEN_SATURATION)?.value ??
        "N/A";
      const sdnn = finalResults.getResult(VitalSignTypes.SDNN)?.value ?? "N/A";
      const stressLvl =
        finalResults.getResult(VitalSignTypes.STRESS_LEVEL)?.value ?? "N/A";
      const bloodPressure =
        finalResults.getResult(VitalSignTypes.BLOOD_PRESSURE)?.value ?? "N/A";
      const prq = finalResults.getResult(VitalSignTypes.PRQ)?.value ?? "N/A";
      const wellnessIndex =
        finalResults.getResult(VitalSignTypes.WELLNESS_INDEX)?.value ?? "N/A";

      const results = {
        wellnessIndex: { value: wellnessIndex }, // You might need to calculate wellnessIndex based on available data
        heartRate: { value: pr },
        breathingRate: { value: rr },
        pulseRateQuotient: { value: prq },
        bloodPressure: { value: bloodPressure },
        oxygenSaturation: { value: oxySaturation },
        stressLevel: { value: stressLvl },
      };

      terminateMeasurement();
      gtData(results, type);

      // Alert.alert(
      //   "Final Results",
      //   `Pulse Rate: ${pr}\nMean RRi: ${meanRRI}`,
      //   [{ text: "OK" }],
      //   { cancelable: false }
      // );
    }
  }, [finalResults]);

  // pop up error if count = 30 but no vital signs returned
  // useEffect(() => {
  //   const currentDateTime = new Date().getTime();
  //   __DEV__ && console.log("currentDateTime " + currentDateTime);
  //   __DEV__ && console.log("lastVitalSignsTimeStamp " + lastVitalSignsTimeStamp);
  //   const timeDifference = currentDateTime - lastVitalSignsTimeStamp;
  //   __DEV__ && console.log("timeDifference " + timeDifference);

  //   if (timeDifference > 13000 && timeDifference < 15000) {
  //     if (type === "face") {
  //       setScreenInstructionTitle(instructionFaceTitleWarn);
  //       setScreenInstruction(instructionFaceWarn);
  //     } else {
  //       setScreenInstructionTitle(instructionFingerTitleWarn);
  //       setScreenInstruction(instructionFingerWarn);
  //     }
  //     setErrIconVisibility(true);
  //     // pauseTimer();
  //     // pauseCircular();
  //   }

  //   if (
  //     (count === 30 && heartRate === "-" && oxygenSaturation === "-") ||
  //     timeDifference > 15000
  //   ) {
  //     setErrIconVisibility(true);
  //     if (type === "face") {
  //       setScreenInstructionTitle(instructionFaceTitleError);
  //       setScreenInstruction(instructionFaceError);
  //     } else {
  //       setScreenInstructionTitle(instructionFingerTitleError);
  //       setScreenInstruction(instructionFingerError);
  //     }
  //     pauseTimer();
  //     pauseCircular();
  //     stopMeasurement();
  //     terminateMeasurement();
  //     setTimeout(() => {
  //       setShowErrModal(true);
  //     }, 1000); // delay time in milliseconds
  //   }

  //   if (count === 99) {
  //     setScreenInstructionTitle(instructionCompleting);
  //   }
  // }, [count]);

  // start timer & circular
  useEffect(() => {
    if (!scanPaused && scanTimerCount === 0) {
      setScanTimerCount(scanTimerCount + 1);
      startTimer();
      startCircular();
      setErrIconVisibility(false);
      if (type === "face") {
        setScreenInstructionTitle(instructionFaceTitle);
        setScreenInstruction(instructionFace);
      } else {
        setScreenInstructionTitle(instructionFingerTitle);
        setScreenInstruction(instructionFinger);
      }
    }
  }, [scanPaused]);

  // error code changed
  useEffect(() => {
    // face
    if (type === "face") {
      if (lastWarningCode === 3504) {
        setScreenInstructionTitle(instructionFaceTitleOrientationWarn);
      } else {
        setScreenInstructionTitle(instructionFaceTitleWarn);
      }
      setScreenInstruction(instructionFaceWarn);

      // finger
    } else {
      setScreenInstructionTitle(instructionFingerTitleWarn);
      setScreenInstruction(instructionFingerError);
    }
  }, [errorCode]);

  // android back button pressed
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      handleBackPress
    );

    return () => {
      backHandler.remove();
    };
  }, []);

  // user minimises the app
  useEffect(() => {
    const handleAppStateChange = (nextAppState) => {
      if (nextAppState === "background") {
        // App has gone to the background

        // intervalRef.current = undefined;
        // intervalRefC.current = undefined;
        clearTimer();
        clearCircular();
        stopMeasurement();
        terminateMeasurement();
      }

      if (nextAppState === "active") {
        setScanAgain(true);
      }
    };

    const listenserChange = AppState.addEventListener(
      "change",
      handleAppStateChange
    );

    return () => {
      listenserChange.remove();
    };
  }, []);

  // error modal Scan Again button is clicked to perform a new scan
  useEffect(() => {
    if (scanAgain === true) {
      xdmEdgeSendEvent({
        eventType: "views", //views
        currentPage: "scanning in progress/health risk assessment/np one",
        previousPage: "scan results/health risk assessment/np one",
        profile: profile,
      });
      setShowErrModal(false);
      setShowExitModal(false);
      setCount(0);
      setProgress(0);
      setScanningCount(0);
      setOxygenSaturation("-");
      setHeartRate("-");
      setScanAgain(false);
      setHealthManagerActive(false);
      setErrIconVisibility(false);
      setScreenInstructionTitle(instructionDetecting);
      setScanPaused(true);
      setScanTimerCount(0);
      setWarningCode();
      setLastWarningCode();
      setErrorCode();
      setException();
      setLastVitalSignsTimeStamp();
      //init();
    }
  }, [scanAgain, init]);

  // page is rendered
  useEffect(() => {
    if (isFocused) {
      //Update the state you want to be updated

      xdmEdgeSendEvent({
        eventType: "views", //views
        currentPage: "scanning in progress/health risk assessment/np one",
        previousPage:
          "choose assessment method - welcome/health risk assessment/np one",
        profile: profile,
      });
      setCount(0);
      setProgress(0);
      setScanningCount(0);
      setOxygenSaturation("-");
      setHeartRate("-");
      //setSessionState();
      setHealthManagerActive(false);
      setScreenInstructionTitle(instructionDetecting);
      setScanPaused(true);
      setScanTimerCount(0);
      setWarningCode();
      setLastWarningCode();
      setErrorCode();
      setException();
      setLastVitalSignsTimeStamp();
      //init();
    } else {
      stopMeasurement();
      terminateMeasurement();
    }
  }, [isFocused, init]);

  // session state of Binah reading changes
  // useEffect(() => {
  //   __DEV__ && console.log("scanningcount is " + scanningCount);

  //   if (
  //     sessionState === SessionState.ACTIVE &&
  //     scanningCount === 0 &&
  //     healthManagerActive
  //   ) {
  //     __DEV__ && console.log("calling startMeasurement w scanning count " + scanningCount);

  //     setTimeout(() => {
  //       startMeasurement();
  //     }, 4000); // delay time in milliseconds
  //   }
  //   if (sessionState === SessionState.MEASURING) {
  //     if (type === "face") {
  //       setScreenInstructionTitle(instructionFaceTitle);
  //       setScreenInstruction(instructionFace);
  //     } else {
  //       setScreenInstructionTitle(instructionFingerTitle);
  //       setScreenInstruction(instructionFinger);
  //     }

  //     setScanningCount(scanningCount + 1);
  //     setScanPaused(false);
  //     __DEV__ && console.log("scan paused ?" + scanPaused);
  //   }
  // }, [sessionState, healthManagerActive]);

  const radius = screenWidth / 3.5;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (progress / scanningTime) * circumference;

  const gtData = useCallback(async (results, type) => {
    getData(results, type, await updateLastScan());
  }, []);

  const startTimer = useCallback(() => {
    intervalRef.current = setInterval(() => {
      setCount((prevCount) => {
        if (prevCount >= 100) {
          clearInterval(intervalRef.current);
          return prevCount;
        }
        return prevCount + 1;
      });
    }, scanningTime * 10);
  }, []);

  const startCircular = useCallback(() => {
    intervalRefC.current = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress >= scanningTime) {
          clearInterval(intervalRefC.current);
          return prevProgress;
        }
        return prevProgress + 1;
      });
    }, 1000);
  }, []);

  const pauseTimer = useCallback(() => {
    setScanPaused(true);
    setScanTimerCount(0);
    clearInterval(intervalRef.current);
  }, []);

  const pauseCircular = useCallback(() => {
    clearInterval(intervalRefC.current);
  }, []);

  const clearTimer = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    intervalRef.current = undefined; // Optional
  }, []);

  const clearCircular = useCallback(() => {
    clearInterval(intervalRefC.current);
    intervalRefC.current = null;
    intervalRefC.current = undefined; // Optional
  }, []);

  const getData = useCallback(async (report, type, lastScanDate) => {
    try {
      const value = await AsyncStorage.getItem("@BinahResult");

      // not 1st time
      if (value) {
        navigation.navigate("ScanResult", {
          results: report,
          isScan: true,
          type: type,
          lastScanDate: lastScanDate,
        });
      }

      // 1st time
      else {
        navigation.navigate("BinahSuccess", {
          results: report,
          isScan: true,
          type: type,
          lastScanDate: lastScanDate,
        });
      }
    } catch (error) {
      console.error(error);
      setException(JSON.stringify(error));
    }
  }, []);

  const handleBackPress = () => {
    // Handle the back button press event

    goBack();
    return true;
  };

  const goBack = async () => {
    terminateMeasurement();
    navigation.navigate("BinahStepThree", { type: type });
  };

  const onExit = async () => {
    terminateMeasurement();
    navigation.navigate("BinahStepTwo");
  };

  const updateLastScan = async () => {
    const formattedData = {
      // mobileNumber: "9841399230",
      mobileNumber: profile?.userName,
    };

    try {
      const res = await axios.post(API_ENDPOINT, formattedData);

      if (res.status !== 200) {
        throw new Error();
      } else {
        return res?.data?.data?.hraDetails?.lastScanDate;
      }
    } catch (error) {}
  };

  const onLicenseActivation = useCallback((activationId) => {
    // the device has been activated with activationId
    if (activationId) {
      setHealthManagerActive(true);
    }
  }, []);

  const isEmpty = (obj) => {
    for (var prop in obj) {
      if (obj.hasOwnProperty(prop)) return false;
    }
    return true;
  };

  const init = useCallback(async () => {
    // duringPermissionsCheck.current = true;
    // const permissionsGranted = await checkCameraPermissions();
    // duringPermissionsCheck.current = false;
    // if (!permissionsGranted) {
    //   showError("Please approve permissions in the device settings");
    //   return;
    // }

    //await terminateSession();
    terminateMeasurement();

    try {
      //await terminateMeasurement();
      session.current = await SessionBuilder.faceSession({
        licenseKey: binahLicenseKey,
      });

      // if (sessionState === SessionState.READY) {
      //   await session.current?.start(MEASUREMENT_DURATION);
      // }
      // else {
      //   await session.current?.stop();
      // }
    } catch (e) {
      const exception = e instanceof HealthMonitorException && e;
      //showError(`Error: ${exception?.code}`);
    }
  });

  // initialize health monitor
  // const init_old = useCallback(async () => {
  //   try {
  //     __DEV__ && console.log("running init");
  //     manager.current = await healthMonitorManager.init(binahLicenseKey);
  //     manager.current?.onLicenseActivation(onLicenseActivation);
  //     const activationId = await manager.current?.getActivationId();
  //     onLicenseActivation(activationId);

  //     manager.current?.onError((code) => {
  //       setErrorCode({ code });
  //     });
  //     manager.current?.onEnabledVitalSigns(setEnabledVitalSigns);
  //     const enabledVitalSignsResult =
  //       await manager.current?.getEnabledVitalSigns();
  //     setEnabledVitalSigns(enabledVitalSignsResult);
  //     manager.current?.onOfflineMeasurements(setOfflineMeasurements);
  //     const offlineMeasurementsResult =
  //       await manager.current?.getOfflineMeasurements();
  //     setOfflineMeasurements(offlineMeasurementsResult);

  //     if (type === "face") {
  //       setScreenInstruction(instructionFace);
  //     } else {
  //       setScreenInstruction(instructionFinger);
  //     }

  //     // const sessionData = {
  //     //   type: type,
  //     //   processingTime: scanningTime,
  //     //   orientation: 0,
  //     //   //subjectDemographic: { age: 35, weight: 75, gender: 1 },
  //     // };

  //     __DEV__ && console.log("before calling manager.current?.createSession");

  //     if (!manager.current) {
  //       throw new Error("Health Monitor Manager is not initiallized");
  //     } else {
  //       __DEV__ && console.log("call createSession");
  //       KeepAwake.activate();
  //       session.current = await manager.current?.createSession(type, {
  //         processingTime: scanningTime,
  //         //subjectDemographic: sessionData.subjectDemographic,
  //       });
  //     }

  //     cleanListeners();

  //     vitalSignsListener.current = session.current?.onVitalSign(
  //       (vitalSigns) => {
  //         setHealthStats((prevStats) => ({ ...prevStats, ...vitalSigns }));
  //         __DEV__ && console.log("vital sign", vitalSigns);
  //         setWarningCode();
  //         setLastWarningCode();
  //         setErrorCode();
  //         setException();

  //         try {
  //           const currentDateTime = new Date().getTime();
  //           __DEV__ && console.log("on vital signs currentDateTime " + currentDateTime);
  //           setLastVitalSignsTimeStamp(currentDateTime);
  //           setScanPaused(false);

  //           const vitalSignsData = vitalSigns;
  //           const heartRateValue = vitalSignsData?.heartRate?.value;
  //           if (heartRateValue) {
  //             setHeartRate(heartRateValue + " bpm");
  //           }
  //           const oxygenSaturation = vitalSignsData?.oxygenSaturation?.value;
  //           if (oxygenSaturation) {
  //             setOxygenSaturation(oxygenSaturation + "%");
  //           }
  //         } catch (e) {
  //           __DEV__ && console.log(e);
  //           setException(JSON.stringify(e));
  //         }
  //       }
  //     );

  //     vitalSignsResultsListener.current = session.current?.onFinalResults(
  //       async (report) => {
  //         setHealthStats(report.results);
  //         __DEV__ && console.log("report is here ", JSON.stringify(report));
  //         __DEV__ && console.log(count);

  //         if (!isEmpty(report.results)) {
  //           setProgress(scanningTime);
  //           if (!count >= 99) {
  //             setCount(99);
  //           }
  //           setScreenInstructionTitle(instructionCompleting);
  //           stopMeasurement();
  //           terminateMeasurement();
  //           getData(report, type, await updateLastScan());
  //         }
  //       }
  //     );

  //     vitalSignsErrorListener.current = session.current?.onErrorAlert(
  //       (error) => {
  //         __DEV__ && console.log(`Session error arrived! code: ${error.code}`);

  //         //if ([3003, 3004, 3006, 3008, 3009].includes(error.code)) {

  //         setErrIconVisibility(true);
  //         setErrorCode(error.code);

  //         pauseTimer();
  //         pauseCircular();
  //         terminateMeasurement();
  //         setTimeout(() => {
  //           setShowErrModal(true);
  //         }, 1000);
  //         //}
  //       }
  //     );

  //     vitalSignsWarningListener.current = session.current?.onWarningAlert(
  //       (warning) => {
  //         __DEV__ && console.log(`Session warning arrived! code: ${warning.code}`);

  //         pauseCircular();
  //         pauseTimer();
  //         setWarningCode(warning.code);
  //         setErrIconVisibility(true);
  //         if (warning.code === 3500) {
  //           if (lastWarningCode != 3504) {
  //             setLastWarningCode(warning.code);
  //           }
  //           if (type === "face") {
  //             setScreenInstructionTitle(instructionFaceTitleWarn);
  //             setScreenInstruction(instructionFaceWarn);
  //           } else {
  //             setScreenInstructionTitle(instructionFingerTitleWarn);
  //             setScreenInstruction(instructionFingerWarn);
  //           }
  //         }

  //         if (warning.code === 3504) {
  //           setLastWarningCode(warning.code);
  //           setScreenInstructionTitle(instructionFaceTitleOrientationWarn);
  //           setScreenInstruction(instructionFaceOrientationWarn);
  //         }
  //       }
  //     );

  //     vitalSignsStateListener.current = session.current?.onStateChange(
  //       (state) => {
  //         __DEV__ && console.log(`Session state has been changed! state: ${state}`);
  //         //setSessionState(state);
  //       }
  //     );

  //     const currentSessionState = await session.current?.getState();
  //     //setSessionState(currentSessionState);
  //   } catch (e) {
  //     setException(JSON.stringify(e));
  //     __DEV__ && console.log(e);
  //   }
  // }, [sessionState]);

  const cleanListeners = useCallback(() => {
    vitalSignsListener.current?.remove?.();
    vitalSignsResultsListener.current?.remove?.();
    vitalSignsWarningListener.current?.remove?.();
    vitalSignsErrorListener.current?.remove?.();
    vitalSignsStateListener.current?.remove?.();
  }, []);

  const stopMeasurement = useCallback(
    async (state) => {
      try {
        if (!session.current) {
        }
        if (session.current && state === SessionState.MEASURING) {
          await session.current?.stop();
        }
      } catch (e) {
        //setSessionError({ code: isNaN(e?.code) ? e?.code : Number(e?.code) });
      }
    },
    [session]
  );

  const terminateMeasurement = useCallback(async () => {
    KeepAwake.deactivate();
    await session.current?.terminate();
    //return true;
  }, []);

  const startToMeasure = async () => {
    try {
      if (!session.current) {
        throw new Error("Session is not initiallized, please create a session");
      }
      if (sessionState === SessionState.READY) {
        await session.current?.start(MEASUREMENT_DURATION);
      }
      setScanPaused(false);
      setScanningCount(scanningCount + 1);
    } catch (e) {
      showError(e);
      setException("startToMeasure err ", JSON.stringify(e));
    }
  };
  const showError = (e) => {
    if (e.code == 4) {
      setScreenInstructionTitle("Disable power saving mode");
      setScreenInstruction("Scan unavailable in power saving mode.");
    } else if (e.code == 14) {
      setScreenInstructionTitle("Battery is low");
      setScreenInstruction(
        "The battery level is low and prevents accurate measurement."
      );
    } else if (e.code == 17) {
      setScreenInstructionTitle("Time not accurate");
      setScreenInstruction(
        "Verify that the device date, time, and timezone are set correctly"
      );
    } else if (e.code == 4) {
      setScreenInstructionTitle("Battery below 20%");
      setScreenInstruction(
        "Connect to charger and wait for sufficient charge."
      );
    } else if (e.code == 3003 || e.code == 3505 || e.code == 3500) {
      setScreenInstructionTitle(instructionFaceTitleError);
      setScreenInstruction("Keep face still for accurate measurement.");
    } else if (e.code == 3004) {
      setScreenInstruction(
        "Please restart your device or application for better results"
      );
    } else if (
      e.code == 2002 ||
      e.code == 2003 ||
      e.code == 2004 ||
      e.code == 2007 ||
      e.code == 2010 ||
      e.code == 2016 ||
      e.code == 2017 ||
      e.code == 2018 ||
      e.code == 2024 ||
      e.code == 2025 ||
      e.code == 2032 ||
      e.code == 2034 ||
      e.code == 2035 ||
      e.code == 2036 ||
      e.code == 2037 ||
      e.code == 2038 ||
      e.code == 2039 ||
      e.code == 2042
    ) {
      console.log("License issue", e.code);
    } else if (e.code == 6004) {
      __DEV__ && console.log("trying to start session before it was ready");
    } else {
      console.log("error", e.code);
      alert(e.code);
    }
  };
  return (
    <>
      <View style={{ zIndex: 1 }}>
        <HeaderInnerPage
          customStyle={{ position: "absolute" }}
          title=""
          onPressBack={() => goBack()}
          showCloseButton={true}
          onPressClose={() => setShowExitModal(true)}
          backgroundImageSource={null}
        />
      </View>
      <View style={[styles.wrapper, { backgroundColor: COLORS.white }]}>
        <View>
          <CameraPreview />

          <BinahHoleView
            screenWidth={screenWidth}
            screenHeight={screenHeight}
            strokeWidth={strokeWidth}
          ></BinahHoleView>
          <InstructionPortion
            screenInstructionTitle={screenInstructionTitle}
            screenInstruction={screenInstruction}
            count={count}
            errIconVisibility={errIconVisibility}
          ></InstructionPortion>
        </View>
        <WarningCodes
          sessionState={sessionState}
          warningCode={warningCode}
          errorCode={errorCode}
          exception={exception}
        ></WarningCodes>
        {showErrModal && <Image style={styles.errorIcon} source={errorIcon} />}
        <View style={styles.circularFrame}>
          <Svg>
            <Circle
              cx={screenWidth / 2}
              cy={screenHeight / 3.5 - strokeWidth + strokeWidth / 3}
              r={radius}
              fill="transparent"
              stroke="white"
              strokeWidth={1}
            />
          </Svg>
        </View>
        <View style={styles.circularProgress}>
          <Svg>
            <Defs>
              <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                <Stop
                  offset="0"
                  stopColor={errIconVisibility ? "#C92E5C" : "#A4CE4E"}
                />
                <Stop
                  offset="1"
                  stopColor={errIconVisibility ? "#FF8F0D" : "#4CA9A0"}
                />
              </LinearGradient>
            </Defs>
            <Circle
              cx={screenWidth / 2}
              cy={screenHeight / 3.5 - strokeWidth + strokeWidth / 3}
              r={radius}
              fill="transparent"
              stroke="url(#grad)"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={`${circumference} ${circumference}`}
              strokeDashoffset={strokeDashoffset}
              transform={`rotate(-90 ${screenWidth / 2} ${
                screenHeight / 3.5 - strokeWidth + strokeWidth / 3
              })`}
            />
          </Svg>
        </View>
        {false && (
          <View style={styles.circularProgress}>
            <Svg>
              <Defs>
                <LinearGradient id="gradErr" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor="#C92E5C" />
                  <Stop offset="1" stopColor="#FF8F0D" />
                </LinearGradient>
              </Defs>
              <Circle
                cx={screenWidth / 2}
                cy={screenHeight / 3.5 - strokeWidth + strokeWidth / 3}
                r={radius}
                fill="transparent"
                stroke="url(#gradErr)"
                strokeWidth={strokeWidth}
                strokeDasharray={`${circumference} ${circumference}`}
                strokeDashoffset={0}
              />
            </Svg>
          </View>
        )}
        <Tabk heartRate={heartRate} oxygenSaturation={oxygenSaturation}></Tabk>
      </View>

      <Modal
        height={250}
        isVisible={showErrModal}
        showBackButton={false}
        showCloseButton={true}
        onPressClose={() => {
          setShowErrModal(false);
          onExit();
        }}
      >
        <View style={styles.modalViewScanError}>
          <Text style={styles.messageErrorTitle}>
            {type.charAt(0).toUpperCase() + type.slice(1)} scanning was
            unsuccessful.
          </Text>
          <Text style={styles.messageErrorContent}>
            {instructionFaceTitleError}
          </Text>
          <MetLifeButton
            variant="primary"
            style={styles.buttonScanAgain}
            text="Exit"
            onPress={() => {
              setShowErrModal(false);
              onExit();
            }}
          />
        </View>
      </Modal>

      <Modal
        height={250}
        isVisible={showExitModal}
        showBackButton={false}
        showCloseButton={true}
        onPressClose={() => setShowExitModal(false)}
      >
        <View style={styles.modalViewScanError}>
          <Text style={styles.messageErrorTitle}>
            Are you sure you want to exit?
          </Text>
          <Text style={styles.messageErrorContent}>
            The scanning is not yet complete. If you exit now, you will need to
            scan again.
          </Text>
          <View
            style={{
              flexDirection: "row",
              width: Dimensions.get("screen").width,
            }}
          >
            <View style={{ width: Dimensions.get("screen").width / 2 }}>
              <MetLifeButton
                variant="secondary"
                style={styles.buttonExit}
                text="Exit"
                onPress={() => onExit()}
              />
            </View>
            <View style={{ width: Dimensions.get("screen").width / 2 }}>
              <MetLifeButton
                variant="primary"
                style={styles.buttonResumeScanning}
                text="Resume Scanning"
                onPress={() => setShowExitModal(false)}
              />
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};
