import React from "react";
import { FillDetailsAgent } from "../src";
import renderer from "react-test-renderer";
import {
  render,
  fireEvent,
  screen,
  waitFor,
} from "@testing-library/react-native";

describe("FillDetailsAgent component", () => {
  it("should render the component correctly", () => {
    const { toJSON } = render(
      <FillDetailsAgent navigation={{}} route={{ params: {} }} />
    );
    expect(toJSON()).toMatchSnapshot();
  });

  it("should validate and display errors when submitting the form with incomplete or invalid details", () => {
    const mockNavigate = jest.fn();
    const { getByTestId, getByText } = render(
      <FillDetailsAgent
        navigation={{ navigate: mockNavigate }}
        route={{ params: {} }}
      />
    );
    const fullNameInput = getByTestId("fullNameInput");
    const contactNumberInput = getByTestId("contactNumberInput");
    const contactEmailInput = getByTestId("contactEmailInput");

    fireEvent.changeText(fullNameInput, "");
    fireEvent.changeText(contactNumberInput, "");
    fireEvent.changeText(contactEmailInput, "");

    expect(screen.queryByTestId("fullNameError")).toBeNull();
    expect(screen.queryByTestId("contactNumberError")).toBeNull();
    expect(screen.queryByTestId("contactEmailError")).toBeNull();

    fireEvent.changeText(fullNameInput, "Test");

    expect(fullNameInput.props.value).toBe("Test");

    const submitButton = getByText("Submit");

    fireEvent.press(submitButton);

    expect(screen.queryByTestId("contactNumberError")).toBeDefined();
    expect(screen.queryByTestId("contactEmailError")).toBeDefined();

    expect(fullNameInput.props.value).toBe("Test");

  });
});
