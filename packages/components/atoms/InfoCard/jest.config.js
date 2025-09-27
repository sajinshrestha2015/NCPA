const base = require("../../../../jest.config.base");
const packageJson = require("./package");

module.exports = {
  ...base,
  displayName: {
    name: packageJson.name,
    color: "yellow",
  },
  setupFiles: [ 
                "<rootDir>/../../../../__tests__/__mocks__/fileMock.js",
                "<rootDir>/../../../../__tests__/__mocks__/react-native-linear-gradient.js",
                "<rootDir>/../../../../__tests__/__mocks__/react-native-responsive-screen.js"
              ], // Include common mocks
};
