import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import HeaderWithGradient from "../src/HeaderWithGradient";
import { Back } from "../assets";

describe("HeaderWithGradient test cases", () => {
  test("should render without props ", () => {
    render(<HeaderWithGradient />);
    expect(screen.getByText("Text")).toBeDefined();
  });
  test("should render with props ", () => {
    render(
      <HeaderWithGradient
        title={"Text 123"}
        onBackButtonPress={() => {}}
        customContainerStyle={{}}
        source={Back}
      />
    );
    expect(screen.getByText("Text 123")).toBeDefined();
  });
  test("should simulate the functions", () => {
    const functionMock = jest.fn();
    render(
      <HeaderWithGradient
        title={"Text 123"}
        onBackButtonPress={() => {
          functionMock();
        }}
        customContainerStyle={{}}
        source={Back}
      />
    );
    const backBtn = screen.getByTestId("headerWithGradient-back-btn");
    fireEvent.press(backBtn);
    expect(functionMock.mock.calls.length).toBe(1);
  });
});
