const base = require('../../../jest.config.base');
const packageJson = require('./package');

module.exports = {
    ...base,
    setupFiles: [
        "<rootDir>/setupFile.js",
        "<rootDir>/../../../__tests__/__mocks__/NativeAnimatedHelper.js",
        "<rootDir>/../../../__tests__/__mocks__/react-native-modal/index.js",
        // "<rootDir>/../../../__tests__/__mocks__/@metlife-one/toastpopup/index.js",
        "<rootDir>/../../../__tests__/__mocks__/@adobe/react-native-aepcore/index.js",
        "<rootDir>/../../../__tests__/__mocks__/@react-native-async-storage/async-storage.js",
        "<rootDir>/../../../__tests__/__mocks__/@twotalltotems/react-native-otp-input/index.js",
        "<rootDir>/../../../__tests__/__mocks__/react-native-config/index.js",
        "<rootDir>/../../../__tests__/__mocks__/react-native-config/index.js",
        "<rootDir>/../../../__tests__/__mocks__/react-native-keychain/index.js",
        "<rootDir>/../../../__tests__/__mocks__/react-native-modal/index.js",
        "<rootDir>/../../../__tests__/__mocks__/react-native-responsive-screen.js",
        "<rootDir>/../../../__tests__/__mocks__/react-native-secure-key-store/index.js",
        "<rootDir>/../../../__tests__/__mocks__/react-native-toast-message/index.js",
        "<rootDir>/../../../__tests__/__mocks__/react-native-safe-area-context.js",
    ], 
    displayName: {
        name: packageJson.name,
        color: "yellow"
    }
};