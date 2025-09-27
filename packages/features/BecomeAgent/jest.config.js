const base = require("../../../jest.config.base");
const packageJson = require("./package");

module.exports = {
  ...base,
  setupFiles: [
    "<rootDir>/../../../__tests__/__mocks__/fileMock.js",
    "<rootDir>/../../../__tests__/__mocks__/react-native-linear-gradient.js",
    "<rootDir>/../../../__tests__/__mocks__/react-native-responsive-screen.js",
    "<rootDir>/../../../__tests__/__mocks__/use-safe-area-context.js",
    "<rootDir>/../../../__tests__/__mocks__/@react-native-async-storage/async-storage.js",
    "<rootDir>/../../../__tests__/__mocks__/react-native-config/index.js",
    "<rootDir>/../../../__tests__/__mocks__/react-native-keychain/index.js",
    "<rootDir>/../../../__tests__/__mocks__/react-native-secure-key-store/index.js",
    "<rootDir>/../../../__tests__/__mocks__/react-native-modal/index.js",
    "<rootDir>/../../../__tests__/__mocks__/react-native-toast-message/index.js",
    "<rootDir>/../../../__tests__/__mocks__/react-native-webview/index.js",
    "<rootDir>/../../../__tests__/__mocks__/@twotalltotems/react-native-otp-input/index.js",
    "<rootDir>/setupTests.js",
  ],
  preset : 'react-native',
  moduleFileExtensions:['ts','tsx','js','jsx','json','node'],
  displayName: {
    name: packageJson.name,
    color: "yellow",
  },
};
