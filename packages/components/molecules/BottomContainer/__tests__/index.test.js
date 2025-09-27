import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import BottomContainer from "../src/BottomContainer";

describe("BottomContainer test cases", () => {
  test("should render without props ", () => {
    jest.spyOn(console, "log").mockImplementation(() => {});

    render(<BottomContainer />);
    const btn = screen.getByText("Login");
    expect(btn).toBeDefined();
    fireEvent.press(btn);
    expect(console.log).toHaveBeenCalled();
  });
  test("should render with props ", () => {
    render(
      <BottomContainer
        buttonGroups={[
          {
            title: "Text 123",
            onPress: () => {},
            customStyle: { backgroundColor: "#00f" },
            customTextStyle: { color: "#fff" },
          },
          {
            title: "Text 1234",
            onPress: () => {},
            customStyle: { backgroundColor: "#00f" },
            customTextStyle: { color: "#fff" },
          },
        ]}
      />
    );
    expect(screen.getByText("Text 123")).toBeDefined();
  });
  test("should simulate the functions", () => {
    const functionMock = jest.fn();
    render(
      <BottomContainer
        buttonGroups={[
          {
            title: "Login 123",
            onPress: functionMock,
            customStyle: { backgroundColor: "#00f" },
            customTextStyle: { color: "#fff" },
          },
        ]}
      />
    );
    const card = screen.getByText("Login 123");
    fireEvent.press(card);
    expect(functionMock.mock.calls.length).toBe(1);
  });
});
