import { BridgeEvents, BridgeModelFactory, BridgeVitalSignsFactory } from "./bridge";
import { NativeModules, Platform, NativeEventEmitter } from "react-native";
const emitter = new NativeEventEmitter(Platform.OS == 'ios' ? NativeModules.BinahEventEmitter : null);
export const SessionEventsRegistry = {
  registerImages: onImageData => {
    const listener = emitter.addListener(BridgeEvents.imageData, data => {
      onImageData(BridgeModelFactory.createImageData(data));
    });
    return {
      remove: () => listener.remove()
    };
  },
  registerVitalSigns: onVitalSign => {
    const listener = emitter.addListener(BridgeEvents.sessionVitalSign, data => {
      const vitalSign = BridgeVitalSignsFactory.createVitalSign(data);
      if (vitalSign) {
        onVitalSign(vitalSign);
      }
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  },
  registerFinalResults: onFinalResults => {
    const listener = emitter.addListener(BridgeEvents.sessionFinalResults, data => {
      onFinalResults(BridgeVitalSignsFactory.createFinalResults(data));
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  },
  registerWarnings: onWarning => {
    const listener = emitter.addListener(BridgeEvents.sessionWarning, data => {
      onWarning(BridgeModelFactory.createWarningData(data));
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  },
  registerErrors: onError => {
    const listener = emitter.addListener(BridgeEvents.sessionError, data => {
      onError(BridgeModelFactory.createErrorData(data));
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  },
  registerSessionState: onSessionState => {
    const listener = emitter.addListener(BridgeEvents.sessionStateChange, data => {
      onSessionState(BridgeModelFactory.createSessionState(data));
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  },
  registerLicenseInfo: onSessionState => {
    const listener = emitter.addListener(BridgeEvents.licenseInfo, data => {
      onSessionState(BridgeModelFactory.createLicenseInfo(data));
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  },
  registerEnabledVitalSigns: onEnabledVitalSigns => {
    const listener = emitter.addListener(BridgeEvents.enabledVitalSigns, data => {
      onEnabledVitalSigns(BridgeModelFactory.createEnabledVitalSigns(data));
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  },
  registerPPGDeviceInfo: onPPGDeviceInfo => {
    const listener = emitter.addListener(BridgeEvents.ppgDeviceInfo, data => {
      onPPGDeviceInfo(BridgeModelFactory.createPPGDeviceInfo(data));
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  },
  registerPPGDeviceBatteryLevel: onPPGDeviceBatteryLevel => {
    const listener = emitter.addListener(BridgeEvents.ppgDeviceBatteryLevel, data => {
      onPPGDeviceBatteryLevel(BridgeModelFactory.createPPGDeviceBatteryLevel(data));
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  }
};
//# sourceMappingURL=SessionEventsRegistry.js.map