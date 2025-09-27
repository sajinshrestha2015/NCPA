import { FlatList } from "react-native";
import mockRNDeviceInfo from "react-native-device-info/jest/react-native-device-info-mock"; // or use require

// Mock the ImagePickerManager native module to allow us to unit test the JavaScript code

jest.mock("react-native-image-picker", () => ({
  showImagePicker: jest.fn(),
  launchCamera: jest.fn(),
  launchImageLibrary: jest.fn(),
}));
jest.mock("react-native-linear-gradient", () => "LinearGradient");
jest.mock("react-native-toast-message", () => ({
  show: jest.fn(),
  hide: jest.fn(),
}));
jest.mock("react-native-keyboard-aware-scroll-view", () => {
  const KeyboardAwareScrollView = ({ children }) => children;
  return { KeyboardAwareScrollView };
});
jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock")
);
jest.mock("react-native-sqlite-storage", () => ({
  DEBUG: jest.fn,
  enablePromise: jest.fn(),
  openDatabase: (...args) => {
    return {
      transaction: (...args) =>
        Promise.resolve({
          executeSql: (query) => {
            return Promise.resolve([]);
          },
        }),
      cleanDb: () => Promise.resolve(),
      executeSql: (query) => {
        return Promise.resolve([]);
      },
    };
  },
}));
jest.mock("react-native-gifted-charts", () => ({
  BarChart: jest.fn(() => "BarChart"),
}));
jest.mock("react-native/Libraries/Animated/NativeAnimatedHelper");
jest.mock("@react-native-community/push-notification-ios", () => {
  return {
    addEventListener: jest.fn(),
    requestPermissions: jest.fn(() => Promise.resolve()),
    getInitialNotification: jest.fn(() => Promise.resolve()),
  };
});
jest.mock("react-native-push-notification", () => ({
  configure: jest.fn(),
  onRegister: jest.fn(),
  onNotification: jest.fn(),
  addEventListener: jest.fn(),
  requestPermissions: jest.fn(),

  getScheduledLocalNotifications: jest.fn(),
  cancelAllLocalNotifications: jest.fn(),
}));
jest.mock("react-native-device-info", () => mockRNDeviceInfo);
jest.mock("react-native-safe-area-context", () => {
  return {
    useSafeAreaInsets: () => {
      return {
        bottom: 1,
        top: 1,
        left: 1,
        right: 1,
      };
    },
  };
});

jest.mock("react-native/Libraries/BatchedBridge/NativeModules", () => ({
  PlatformConstants: {
    getConstants() {
      return {
        reactNativeVersion: {
          major: 0,
          minor: 69,
        },
      };
    },
  },
  DeviceInfo: {
    getConstants() {
      return {
        Dimensions: {
          window: {
            fontScale: 2,
            height: 1334,
            scale: 2,
            width: 750,
          },
          screen: {
            fontScale: 2,
            height: 1334,
            scale: 2,
            width: 750,
          },
        },
      };
    },
  },
  ImageLoader: {
    getSize: jest.fn((uri, success) =>
      process.nextTick(() => success(320, 240))
    ),
    prefetchImage: jest.fn(),
  },
  SettingsManager: {
    settings: {
      AppleLocal: "pt-br",
      AppleLanguages: ["pt-br"],
    },
  },
}));
jest.mock("react-native/Libraries/EventEmitter/NativeEventEmitter", () => {
  return class MockNativeEventEmitter {
    addListener = () => jest.fn();
    removeListener = () => jest.fn();
    removeAllListeners = () => jest.fn();
  };
});
jest.mock("react-native/Libraries/Utilities/Platform", () => ({
  OS: "ios", // or 'ios'
  select: () => null,
}));
jest.mock("react-native-permissions", () => {
  return {
    PERMISSIONS: "",
    RESULTS: "",
    check: jest.fn(),
    checkLocationAccuracy: jest.fn(),
    checkMultiple: jest.fn(),
    checkNotifications: jest.fn(),
    openLimitedPhotoLibraryPicker: jest.fn(),
    openSettings: jest.fn(),
    request: jest.fn(),
    requestLocationAccuracy: jest.fn(),
    requestMultiple: jest.fn(),
    requestNotifications: jest.fn(),
  };
});
