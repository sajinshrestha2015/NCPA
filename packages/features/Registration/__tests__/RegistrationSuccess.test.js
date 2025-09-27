import React from "react";
import { RegistrationSuccess } from "../src/screens/RegistrationSuccess/RegistrationSuccess";
import { render, screen } from "@testing-library/react-native";

const mockedDispatch = jest.fn();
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

describe("RegistrationSuccess test cases", () => {
  test("should render without props", () => {
    render(<RegistrationSuccess />);
    expect("Enter Your Policy Number").toBeDefined();
  });

  test("should render with props", () => {
    render(<RegistrationSuccess navigation={{ navigate: jest.fn() }} />);
    expect("Enter Your Policy Number").toBeDefined();
  });

  test("should show the buttons (Back To Home, Login) ", () => {
    render(<RegistrationSuccess />);

    const back2HomeBtn = screen.getByTestId("back2Home");
    const loginBtnBtn = screen.getByTestId("loginBtn");

    expect(back2HomeBtn).toBeTruthy();
    expect(loginBtnBtn).toBeTruthy();
  });
});
