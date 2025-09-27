import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import OnboardingCard from "../src/OnboardingCard";
import { Back } from "../assets";

describe("OnboardingCard test cases", () => {
  test("should render without props ", () => {
    render(<OnboardingCard />);
    expect(screen.getByText("Text")).toBeDefined();
  });
  test("should render with props ", () => {
    render(
      <OnboardingCard
        source={Back}
        title={"Text 123"}
        onBackButtonPress={() => __DEV__ && console.log("back button press")}
        contentTitle={"Test 123"}
        description={""}
        customContainerStyle={{}}
      />
    );
    expect(screen.getByText("Text 123")).toBeDefined();
  });
  test("should simulate the functions", () => {
    const functionMock = jest.fn();
    render(
      <OnboardingCard
        source={Back}
        title={"Text 123"}
        onBackButtonPress={() => {
          functionMock();
        }}
        contentTitle={"Test 123"}
        description={""}
        customContainerStyle={{}}
      />
    );
    const card = screen.getByTestId("headerWithGradient-back-btn");
    fireEvent.press(card);
    expect(functionMock.mock.calls.length).toBe(1);
  });
});
