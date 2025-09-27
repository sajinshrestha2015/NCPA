const base = require("../../../../jest.config.base");
const packageJson = require("./package");

module.exports = {
  ...base,
  setupFiles: [
    "<rootDir>/setupTests.js",
    "<rootDir>/../../../../__tests__/__mocks__/fileMock.js",
    "<rootDir>/../../../../__tests__/__mocks__/react-native-responsive-screen.js",
    "<rootDir>/../../../../__tests__/__mocks__/react-native-webview.js",
    "<rootDir>/../../../../__tests__/__mocks__/react-native-modal.js",
  ],
  displayName: {
    name: packageJson.name,
    color: "yellow",
  },
};
