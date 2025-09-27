import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import InfoCard from "../src/InfoCard";
import { Text } from "react-native";

describe("InfoCard test cases", () => {
  test("should render without props ", () => {
    render(<InfoCard />);
    expect(screen.getByText("Text")).toBeDefined();
  });
  test("should render with props ", () => {
    render(<InfoCard children={<Text>Text 123</Text>} close={false} />);
    expect(screen.getByText("Text 123")).toBeDefined();
  });
  test("should simulate the functions", () => {
    const functionMock = jest.fn();
    render(
      <InfoCard
        children={<Text>Text 123</Text>}
        close={true}
        onClosePress={() => functionMock()}
      />
    );
    const card = screen.getByText("Text 123");
    const closeBtn = screen.getByTestId("infoCard-close");
    fireEvent.press(closeBtn);
    expect(functionMock.mock.calls.length).toBe(1);
  });
});
