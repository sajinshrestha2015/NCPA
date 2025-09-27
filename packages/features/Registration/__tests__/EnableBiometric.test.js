import React from "react";
import { EnableBiometric } from "../src/screens/EnableBiometric/EnableBiometric";
import { render } from "@testing-library/react-native";

jest.mock("react-native/Libraries/Utilities/Platform", () => {
  const platform = jest.requireActual(
    "react-native/Libraries/Utilities/Platform"
  );
  return {
    OS: "android", // or 'ios'
    select: () => null,
    constants: {
      ...platform.constants,
      reactNativeVersion: {
        major: 0,
        minor: 65,
        patch: 1,
      },
    },
  };
});

const mockedDispatch = jest.fn();
jest.mock("@react-navigation/native", () => {
  const actualNav = jest.requireActual("@react-navigation/native");
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: jest.fn(),
      dispatch: mockedDispatch,
    }),
  };
});

describe("EnableBiometric test cases", () => {
  test("render without props", () => {
    render(<EnableBiometric />);
    expect("Enable Biometric Authentication").toBeDefined();
  });

  test("render with props", () => {
    render(
      <EnableBiometric
        onChildClose={jest.fn()}
        details={{}}
        isActiveView={false}
      />
    );
    expect("Enable Biometric Authentication").toBeDefined();
  });
});
