jest.mock("react-native-image-picker", () => ({
  showImagePicker: jest.fn(),
  launchCamera: jest.fn(),
}));
