import React from "react";
import { DoYouOwnMetlifePolicy } from "../src/screens/DoYouOwnMetlifePolicy/DoYouOwnMetlifePolicy";
import { render, screen, fireEvent } from "@testing-library/react-native";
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

describe("DoYouOwnMetlifePolicy test cases", () => {
  test("should render without props", () => {
    render(<DoYouOwnMetlifePolicy />);
    expect(screen.getByText("Do you own any MetLife policies?")).toBeDefined();
  });

  test("should render with props", () => {
    render(<DoYouOwnMetlifePolicy isActiveView={true} />);
    expect(screen.getByText("Do you own any MetLife policies?")).toBeDefined();
  });

  test("should simulate the functions", () => {
    const functionMock = jest.fn();
    const functionMockOne = jest.fn();
    render(
      <DoYouOwnMetlifePolicy
        isActiveView={true}
        onPressYes={functionMock}
        onPressNo={functionMockOne}
      />
    );

    const noBtn = screen.getByText("No");
    const yesBtn = screen.getByText("Yes");

    fireEvent.press(noBtn);
    fireEvent.press(yesBtn);

    expect(functionMock.mock.calls.length).toBe(1);
    expect(functionMockOne.mock.calls.length).toBe(1);
  });
});
