// import React, {
//   createContext,
//   useCallback,
//   useContext,
//   useEffect,
//   useState,
//   useRef,
// } from "react";
// import {
//   DeviceCapabilities,
//   healthMonitorManager,
//   MeasurementReport,
//   SessionState,
//   HealthMonitorManager,
//   VitalSigns,
//   Session,
//   SessionTypes,
//   BinahListener,
//   HealthMonitorCodes,
//   SubjectDemographic,
// } from "binah-react-native-sdk";

// // import { cameraPermissionCheck } from "../utils";

// export const useBinah = () => {
//   const manager = useRef();
//   // const session = useRef();

//   const vitalSignsListener = useRef();
//   const vitalSignsResultsListener = useRef();
//   const stateChangeListener = useRef();
//   const sessionErrorListener = useRef();
//   const sessionWarningListener = useRef();
//   const roiValidListener = useRef();

//   const [healthManagerError, setHealthManagerError] = useState();
//   const [enabledVitalSigns, setEnabledVitalSigns] = useState();
//   const [offlineMeasurements, setOfflineMeasurements] = useState();

//   const [sessionError, setSessionError] = useState();
//   const [sessionWarning, setSessionWarning] = useState();
//   const [sessionType, setSessionType] = useState();
//   const [healthStats, setHealthStats] = useState();
//   const [sessionState, setSessionState] = useState();
//   const [roiValid, setRoiValid] = useState(false);
//   const [healthManagerActive, setHealthManagerActive] = useState(false);
//   const warningTimeout = useRef();

//   const resetStats = useCallback(() => setHealthStats(undefined), []);

//   // eslint-disable-next-line @typescript-eslint/no-unused-vars
//   // const onLicenseActivation = useCallback((activationId) => {
//   //   // the device has been activated with activationId
//   //   __DEV__ && console.log("onLicenseActivation " + activationId);
//   // }, []);

//   const cleanListeners = useCallback(() => {
//     vitalSignsListener.current?.remove?.();
//     vitalSignsResultsListener.current?.remove?.();
//     stateChangeListener.current?.remove?.();
//     sessionErrorListener.current?.remove?.();
//     roiValidListener.current?.remove?.();
//     sessionWarningListener.current?.remove?.();
//   }, []);

//   // eslint-disable-next-line react-hooks/exhaustive-deps
//   useEffect(() => cleanListeners, []);
//   const sessionData = {
//     type: null,
//     processingTime: 0,
//     subjectDemographic: undefined,
//   };

//   const createSession = useCallback(
//     async (sessionData) => {
//       if (!manager.current) {
//         throw new Error("Health Monitor Manager is not initiallized");
//       } else {
//         __DEV__ && console.log("Health Monitor Manager is not initiallized");
//       }

//       session.current = await manager.current.createSession(sessionData.type, {
//         processingTime: sessionData.processingTime,
//         subjectDemographic: sessionData.subjectDemographic,
//       });

//       cleanListeners();

//       setSessionType(sessionData.type);

//       vitalSignsListener.current = session.current.onVitalSign((vitalSigns) =>
//         setHealthStats((prevStats) => ({ ...prevStats, ...vitalSigns }))
//       );

//       vitalSignsResultsListener.current = session.current.onFinalResults(
//         (report) => setHealthStats(report.results)
//       );

//       stateChangeListener.current = session.current.onStateChange((state) => {
//         setSessionState(state);
//         if (state === SessionState.MEASURING) {
//           resetStats();
//         } else if (state === SessionState.TERMINATED) {
//           setSessionError(undefined);
//           setRoiValid(false);
//         }
//       });

//       sessionErrorListener.current =
//         session.current.onErrorAlert(setSessionError);

//       sessionWarningListener.current = session.current.onWarningAlert(
//         (warningAlert) => {
//           if (
//             sessionWarning?.code ===
//             HealthMonitorCodes.MEASUREMENT_CODE_MISDETECTION_DURATION_EXCEEDS_LIMIT_WARNING
//           ) {
//             resetStats();
//           }
//           // ignore orientation warning when not measuring
//           if (
//             sessionWarning?.code ===
//               HealthMonitorCodes.MEASUREMENT_CODE_UNSUPPORTED_ORIENTATION_WARNING &&
//             sessionState !== SessionState.MEASURING
//           ) {
//             return;
//           }
//           setSessionWarning(warningAlert);

//           if (warningTimeout?.current) {
//             clearTimeout(warningTimeout?.current);
//           }
//           warningTimeout.current = setTimeout(() => {
//             setSessionWarning(undefined);
//           }, 3000);
//         }
//       );

//       roiValidListener.current = session.current.onRoiValid((isValid) => {
//         if (!isValid) {
//           resetStats();
//         }
//         setRoiValid(isValid);
//       });

//       // const currentSessionState = session.current.getState();

//       // setSessionState(currentSessionState);
//     },
//     [cleanListeners, resetStats, sessionState, sessionWarning?.code]
//   );

//   const startMeasurement = useCallback(async () => {
//     try {
//       if (!session.current) {
//         throw new Error("Session is not initiallized, please create a session");
//       }
//       setSessionError(undefined);
//       await session.current.start();
//     } catch (e) {
//       setSessionError({ code: isNaN(e?.code) ? e?.code : Number(e?.code) });
//     }
//   }, []);

//   const stopMeasurement = useCallback(async () => {
//     try {
//       if (!session.current) {
//         throw new Error("Session is not initiallized, please create a session");
//       }
//       await session.current.stop();
//     } catch (e) {
//       setSessionError({ code: isNaN(e?.code) ? e?.code : Number(e?.code) });
//     }
//   }, []);

//   const terminateSession = useCallback(
//     async (options = { resetReport: true }) => {
//       if (session.current) {
//         await session.current.terminate();
//         session.current = undefined;
//         if (options.resetReport) {
//           resetStats();
//         }
//       }
//     },
//     [resetStats]
//   );

//   const clearErrors = useCallback(() => {
//     setSessionError(undefined);
//     setSessionError(undefined);
//     setHealthManagerError(undefined);
//   }, []);

//   const BinahContext = createContext({
//     createSession: () => Promise.resolve(),
//     startMeasurement: () => Promise.resolve(),
//     stopMeasurement: () => Promise.resolve(),
//     terminateSession: (options) => Promise.resolve(),
//     clearErrors: () => {},
//     roiValid: false,
//     sessionState: undefined,
//     sessionType: undefined,
//     healthStats: undefined,
//     sessionError: undefined,
//     sessionWarning: undefined,
//     healthManagerError: undefined,
//     healthManagerActive: false,
//     offlineMeasurements: undefined,
//     enabledVitalSigns: undefined,
//     activationId: undefined,
//   });

//   const session = useContext(BinahContext);

//   if (!session) {
//     throw new Error("You are using 'useBinah' hook outside of BinahProvider");
//   }
//   return session;
// };
