import React from "react";
import { EnterPolicyNumber } from "../src/screens/EnterPolicyNumber/EnterPolicyNumber";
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
describe("EnterPolicyNumber test cases", () => {
  test("should render without props", () => {
    render(<EnterPolicyNumber />);
    expect("Enter Your Policy Number").toBeDefined();
  });

  test("should render with props", () => {
    render(
      <EnterPolicyNumber
        onVerifyPolicySuccess={jest.fn()}
        isActiveView={false}
      />
    );
    expect("Enter Your Policy Number").toBeDefined();
  });
});
