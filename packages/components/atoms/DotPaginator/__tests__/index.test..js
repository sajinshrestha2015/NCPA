import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import DotPaginator from "../src/DotPaginator";
import { Animated } from "react-native";
import { Onboarding1, Onboarding2, Onboarding3 } from "../assets";

describe("DotPaginator test cases", () => {
  test("should render without props ", () => {
    const sc = render(<DotPaginator />);
    expect(sc).toMatchSnapshot();
  });
  test("should render with props ", () => {
    const sc = render(
      <DotPaginator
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
        scrollX={new Animated.Value(0)}
        customDotContainerStyle={{}}
        customDotStyle={{}}
      />
    );
    expect(sc).toMatchSnapshot();
  });
});
