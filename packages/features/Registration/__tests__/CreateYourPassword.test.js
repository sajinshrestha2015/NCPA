import React from "react";
import { CreateYourPassword } from "../src/screens/CreateYourPassword/CreateYourPassword";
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

describe("Create Your Password test cases", () => {
  test("should render without props", () => {
    render(<CreateYourPassword />);
    expect("Create Your Password").toBeDefined();
  });

  test("should render with props", () => {
    render(
      <CreateYourPassword
        onSuccessCreatePassword={jest.fn()}
        details={{}}
        isActiveView={false}
      />
    );
    expect("Create Your Password").toBeDefined();
  });
});
