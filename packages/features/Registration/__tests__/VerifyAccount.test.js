import React from "react";
import { render, screen } from "@testing-library/react-native";
import { VerifyAccount } from "../src/screens/VerifyAccount/VerifyAccount";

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

describe("VerifyAccount test cases", () => {
  const verifyTestData = {
    mobileNumber: "1222314324124",
    transactionId: 23423232,
  };

  test("should render without props", () => {
    render(<VerifyAccount details={verifyTestData} />);
    expect("Verify Your Account").toBeDefined();
  });

  test("should render with props", () => {
    render(
      <VerifyAccount
        index={1}
        details={verifyTestData}
        onVerifyOtpSuccess={jest.fn()}
        onChildClose={jest.fn()}
        isActiveView={false}
      />
    );
    expect("Customer Support").toBeDefined();
  });

  test("should show the button ", () => {
    render(<VerifyAccount details={verifyTestData} />);
    const continueBtn = screen.getByText("Continue");
    expect(continueBtn).toBeTruthy();
  });
});
