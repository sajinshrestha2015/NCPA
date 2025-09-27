import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import RadioButton from "../src/RadioButton";
import { Text } from "react-native";

describe("RadioButton test cases", () => {
  test("should render without props ", () => {
    render(<RadioButton />);
    expect(screen.getByText("Text")).toBeDefined();
  });
  test("should render with props ", () => {
    render(
      <RadioButton
        RadioInfo={["yellow"]}
        title={"Text 123"}
        isSelected={false}
        selectedValue={""}
        updateSelectedValue={() => {}}
      />
    );
    expect(screen.getByText("Text 123")).toBeDefined();
  });
  test("should simulate the functions", () => {
    const functionMock = jest.fn();
    const data = ["red", "white"];
    render(
      <RadioButton
        RadioInfo={data}
        title={"Text 123"}
        isSelected={true}
        selectedValue={"red"}
        updateSelectedValue={() => {
          functionMock();
        }}
      />
    );
    data.map((val, index) => {
      const card = screen.getByTestId("ButtonID-" + val);
      fireEvent.press(card);
      expect(functionMock.mock.calls.length).toBe(index + 1);
    });
  });
});
