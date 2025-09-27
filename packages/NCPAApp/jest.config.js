const base = require("../../jest.config.base");
const packageJson = require("./package");

module.exports = {
  ...base,
  displayName: {
    name: packageJson.name,
    color: "yellow",
  },
  preset: "react-native",
  setupFiles: ["<rootDir>/setupTests.js"],
};
