/** @type {import('jest').Config} */

const config = {
  cacheDirectory: "<rootDir>/tmp/cache",
  
  collectCoverage: false, // Allow override using CLI parameter
  coverageDirectory: "<rootDir>/tmp/coverage/",
  coveragePathIgnorePatterns: [
    "<rootDir>/build/",
    "<rootDir>/dist/",
    "<rootDir>/node_modules/",
    "<rootDir>/mocks/",
  ],
  globals: { 
    __DEV__: true,
    babelConfig: true,
   },
  moduleDirectories: ["node_modules"],
  moduleFileExtensions: ["js", "ts"],
  moduleNameMapper: {
    "\\.(jpg|ico|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$":
      "<rootDir>/mocks/fileMock.js",
    "\\.(css|less)$": "<rootDir>/mocks/fileMock.js",
  },
  preset: "react-native",
  reporters: [
    "default",
    [
      "jest-junit",
      { outputDirectory: "tmp/reports", outputName: "report.xml" },
    ],
  ],
  
  // rootDir: "./",
  // testRegex: "(/__tests__/.*|(\\.|/)(test|spec))\\.js$",
  // testRegex: "(/__tests__/.*|(\\.|/)(test|spec))\\.ts$", // FUTURE: Enable when project start use typescript
  transform: {
    // "^.+\\.(ts|tsx)?$": "ts-jest", // FUTURE: Enable when project start use typescript
    "^.+\\.(js|jsx)$": ["babel-jest"],
    
  },
  transformIgnorePatterns: [
    "/node_modules/(?!(@react-native|react-native|react-navigation|@metlife-one)/)",
    // "<rootDir>/node_modules/(?!(@react-native|react-native|react-navigation|@metlife-one)/).*/",
    "jest-runner",
  ],
  // transformIgnorePatterns: [],
  verbose: true, // Allow override using CLI parameter
};

module.exports = config;
