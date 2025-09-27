const base = require('../../../../jest.config.base');
const packageJson = require('./package');

module.exports = {
    ...base,
    setupFiles: ["<rootDir>/setupTests.js"],//For simple mocks
    displayName: {
        name: packageJson.name,
        color: "yellow"
    }
};