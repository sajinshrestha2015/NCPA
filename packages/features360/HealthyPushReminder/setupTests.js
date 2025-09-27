import mockRNDeviceInfo from "react-native-device-info/jest/react-native-device-info-mock"; // or use require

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
jest.mock("react-native-device-info", () => mockRNDeviceInfo);
