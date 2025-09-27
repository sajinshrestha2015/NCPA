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
