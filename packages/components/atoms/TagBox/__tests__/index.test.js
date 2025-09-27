import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import TagBox from "../src/TagBox";

describe("TagBox test cases", () => {
  test("should render without props ", () => {
    render(<TagBox />);
    expect(screen.getByText("Tag box")).toBeDefined();
  });
  test("should render with props ", () => {
    render(<TagBox text={"Tag box"} onPress={() => {}} />);
    expect(screen.getByText("Tag box")).toBeDefined();
  });
  test("should simulate the functions", () => {
    const functionMock = jest.fn();
    render(<TagBox text={"Text 123"} onPress={() => functionMock()} />);
    const card = screen.getByTestId("tagBox1");
    fireEvent.press(card);
    expect(functionMock.mock.calls.length).toBe(1);
  });
});
