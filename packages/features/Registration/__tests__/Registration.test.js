import React from "react";
import { Registration } from "../src/screens/Registration";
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

describe("Registration test cases", () => {
  test("should render without props", () => {
    let screen = render(<Registration />);
    expect(screen.getByText("Account Registration")).toBeDefined();
  });

  test("should render props", () => {
    render(<Registration isVisible={true} />);
    expect(screen.getByText("Account Registration")).toBeDefined();
  });
});
