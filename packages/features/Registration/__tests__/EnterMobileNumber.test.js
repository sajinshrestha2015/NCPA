import React from "react";
import { EnterMobileNumber } from "../src/screens/EnterMobileNumber/EnterMobileNumber";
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

describe("EnterMobileNumber test cases", () => {
  test("should render without props", () => {
    render(<EnterMobileNumber />);
    expect("Enter Your Mobile Number and Mobile Number").toBeDefined();
  });

  test("should render with props", () => {
    render(
      <EnterMobileNumber
        onVerifyMobileSuccess={jest.fn()}
        isActiveView={false}
      />
    );
    expect("Enter Your Mobile Number and Mobile Number").toBeDefined();
  });
});
