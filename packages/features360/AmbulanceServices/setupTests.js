jest.mock("react-native-linear-gradient", () => "LinearGradient");
jest.mock("react-native/Libraries/Animated/NativeAnimatedHelper");
jest.mock("react-native-toast-message", () => ({
  show: jest.fn(),
  hide: jest.fn(),
}));
jest.mock("react-native/Libraries/Utilities/Platform", () => ({
  OS: "android", // or 'ios'
  select: () => null,
}));
