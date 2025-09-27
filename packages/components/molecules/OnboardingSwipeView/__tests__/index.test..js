import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import OnboardingSwipeView from "../src/OnboardingSwipeView";
import { Onboarding1, Onboarding2, Onboarding3 } from "../assets";

describe("OnboardingSwipeView test cases", () => {
  test("should render without props ", () => {
    render(<OnboardingSwipeView />);
    expect(screen.getByText("Text")).toBeDefined();
  });
  test("should render with props ", () => {
    render(
      <OnboardingSwipeView
        data={[]}
        currentIndex={0}
        onBackPress={() => __DEV__ && console.log("onBackPress")}
        onNextPress={() => __DEV__ && console.log("onNextPress")}
        buttonText={"Text 123"}
        onButtonPress={() => __DEV__ && console.log("onButtonPress")}
        flatListref={null}
      />
    );
    expect(screen.getByText("Text 123")).toBeDefined();
  });

  test("should simulate the functions", () => {
    const functionMockOne = jest.fn();
    const functionMockTwo = jest.fn();
    const functionMockThree = jest.fn();
    render(
      <OnboardingSwipeView
        data={[
          {
            source: Onboarding1,
            title: "Text",
            contentTitle: "ContentText",
            description: "DescriptionText",
          },
          {
            source: Onboarding2,
            title: "Text2",
            contentTitle: "ContentText",
            description: "DescriptionText",
          },
          {
            source: Onboarding3,
            title: "Text3",
            contentTitle: "ContentText",
            description: "DescriptionText",
          },
        ]}
        currentIndex={1}
        onBackPress={() => functionMockOne()}
        onNextPress={() => functionMockTwo()}
        buttonText={"Text 123"}
        onButtonPress={() => functionMockThree()}
        flatListref={null}
      />
    );
    const backBtn = screen.getByTestId("onBoardingSwipeView-back-btn");
    fireEvent.press(backBtn);
    expect(functionMockOne.mock.calls.length).toBe(1);

    const nextBtn = screen.getByTestId("onBoardingSwipeView-next-btn");
    fireEvent.press(nextBtn);
    expect(functionMockTwo.mock.calls.length).toBe(1);

    const btn = screen.getByTestId("onBoardingSwipeView-btn");
    fireEvent.press(btn);
    expect(functionMockThree.mock.calls.length).toBe(1);
  });
});
