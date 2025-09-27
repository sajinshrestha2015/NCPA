"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SessionEventsRegistry = void 0;
var _bridge = require("./bridge");
var _reactNative = require("react-native");
const emitter = new _reactNative.NativeEventEmitter(_reactNative.Platform.OS == 'ios' ? _reactNative.NativeModules.BinahEventEmitter : null);
const SessionEventsRegistry = {
  registerImages: onImageData => {
    const listener = emitter.addListener(_bridge.BridgeEvents.imageData, data => {
      onImageData(_bridge.BridgeModelFactory.createImageData(data));
    });
    return {
      remove: () => listener.remove()
    };
  },
  registerVitalSigns: onVitalSign => {
    const listener = emitter.addListener(_bridge.BridgeEvents.sessionVitalSign, data => {
      const vitalSign = _bridge.BridgeVitalSignsFactory.createVitalSign(data);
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
    const listener = emitter.addListener(_bridge.BridgeEvents.sessionFinalResults, data => {
      onFinalResults(_bridge.BridgeVitalSignsFactory.createFinalResults(data));
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  },
  registerWarnings: onWarning => {
    const listener = emitter.addListener(_bridge.BridgeEvents.sessionWarning, data => {
      onWarning(_bridge.BridgeModelFactory.createWarningData(data));
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  },
  registerErrors: onError => {
    const listener = emitter.addListener(_bridge.BridgeEvents.sessionError, data => {
      onError(_bridge.BridgeModelFactory.createErrorData(data));
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  },
  registerSessionState: onSessionState => {
    const listener = emitter.addListener(_bridge.BridgeEvents.sessionStateChange, data => {
      onSessionState(_bridge.BridgeModelFactory.createSessionState(data));
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  },
  registerLicenseInfo: onSessionState => {
    const listener = emitter.addListener(_bridge.BridgeEvents.licenseInfo, data => {
      onSessionState(_bridge.BridgeModelFactory.createLicenseInfo(data));
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  },
  registerEnabledVitalSigns: onEnabledVitalSigns => {
    const listener = emitter.addListener(_bridge.BridgeEvents.enabledVitalSigns, data => {
      onEnabledVitalSigns(_bridge.BridgeModelFactory.createEnabledVitalSigns(data));
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  },
  registerPPGDeviceInfo: onPPGDeviceInfo => {
    const listener = emitter.addListener(_bridge.BridgeEvents.ppgDeviceInfo, data => {
      onPPGDeviceInfo(_bridge.BridgeModelFactory.createPPGDeviceInfo(data));
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  },
  registerPPGDeviceBatteryLevel: onPPGDeviceBatteryLevel => {
    const listener = emitter.addListener(_bridge.BridgeEvents.ppgDeviceBatteryLevel, data => {
      onPPGDeviceBatteryLevel(_bridge.BridgeModelFactory.createPPGDeviceBatteryLevel(data));
    });
    return {
      remove: () => {
        listener.remove();
      }
    };
  }
};
exports.SessionEventsRegistry = SessionEventsRegistry;
//# sourceMappingURL=SessionEventsRegistry.js.map