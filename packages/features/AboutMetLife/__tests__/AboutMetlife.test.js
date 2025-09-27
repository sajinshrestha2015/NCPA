import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import { AboutMetLife } from "../src/screens/AboutMetLife";
import { metlifeGlobal } from "../src/assets";
import { Card } from "../src/components/Card";

const testData = {
  title: "Some Title",
  description: `lorem ipsum dolor sit amet.lorem ipsum dolor sit amet.`,
  image: metlifeGlobal,
};

describe("AboutMetLife test cases", () => {
  test("should render without props ", () => {
    render(<AboutMetLife />);
    expect(screen.getByText("About MetLife")).toBeDefined();
  });

  test("should render card(MetLife Global) ", () => {
    render(<AboutMetLife />);
    expect(screen.getByText("MetLife Global")).toBeDefined();
  });
  
  test("should render card(MetLife Nepal) ", () => {
    render(<AboutMetLife />);
    expect(screen.getByText("MetLife Nepal")).toBeDefined();
  });

  test("(Card component) should render without props ", () => {
    render(<Card />);
    expect(screen.getByText("Read More")).toBeDefined();
  });

  test("(Card component) should render with props ", () => {
    render(
      <Card
        title={testData.title}
        description={testData.description}
        image={testData.image}
        onPress={() => {}}
      />
    );
    expect(screen.getByText("Some Title")).toBeDefined();
  });

  test("(Card component) should simulate functions", () => {
    const mockFunc = jest.fn();
    render(
      <Card
        title={testData.title}
        description={testData.description}
        image={testData.image}
        testId="testid001"
        onPress={() => mockFunc()}
      />
    );
    const closeBtn = screen.getByTestId("testid001");
    fireEvent.press(closeBtn);
    expect(mockFunc.mock.calls.length).toBe(1);
  });
});
