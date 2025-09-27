import React from "react";
import { UpdateMobileNumber } from "../src/screens/UpdateMobileNumber/UpdateMobileNumber";
import { render, screen, fireEvent } from "@testing-library/react-native";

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

describe("UpdateMobileNumber test cases", () => {
  test("should render without props", () => {
    render(<UpdateMobileNumber />);
    expect(screen.getByText("Update Mobile Number")).toBeDefined();
  });

  test("should render with props", () => {
    render(<UpdateMobileNumber onChildClose={jest.fn()} />);
    expect(screen.getByText("Update Mobile Number")).toBeDefined();
  });

  test("should simulate the functions", () => {
    const functionMock = jest.fn();
    render(<UpdateMobileNumber onChildClose={functionMock} />);

    const submitBtn = screen.getByText("Submit");
    fireEvent.press(submitBtn);

    expect(functionMock.mock.calls.length).toBe(1);
  });
});
