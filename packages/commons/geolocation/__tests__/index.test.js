import { getCurrentPosition } from "../index";

jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock")
);
jest.mock(
  "react-native//Libraries/PermissionsAndroid/PermissionsAndroid",
  () => {
    const PermissionsAndroid = jest.requireActual(
      "react-native//Libraries/PermissionsAndroid/PermissionsAndroid"
    );
    return {
      ...PermissionsAndroid,
      check: jest.fn(() => new Promise((resolve) => resolve(true))),
      request: jest.fn(() => new Promise((resolve) => resolve(true))),
    };
  }
);
describe("first", () => {
  test("should work geolocation", async () => {
    jest.mock("react-native/Libraries/Utilities/Platform", () => ({
      OS: "ios", // or 'ios'
      select: () => null,
    }));
    const onSuccessMock = jest.fn();
    const onFailureMock = jest.fn();
    await getCurrentPosition(
      (info) => {
        onSuccessMock();
      },
      (errorInfo) => {
        onFailureMock();
      }
    );
    expect(onSuccessMock.mock.calls.length).toBe(1);
    expect(onFailureMock.mock.calls.length).toBe(0);
  });
});
describe("second", () => {
  //Clear most of Platform RESEARCH_TIME
  // jest.resetModules();

  jest.mock("react-native/Libraries/Utilities/Platform", () => ({
    OS: "android", // or 'ios'
    select: () => null,
  }));
  test("should work geolocation with default props", async () => {
    const onSuccessMock = jest.fn();
    const onFailureMock = jest.fn();
    const a = await getCurrentPosition(
      (info) => {
        onSuccessMock();
      },
      (errorInfo) => {
        onFailureMock();
      }
    );
    expect(a).not.toBeDefined();
    expect(onSuccessMock.mock.calls.length).toBe(1);
    expect(onFailureMock.mock.calls.length).toBe(0);
  });
});
