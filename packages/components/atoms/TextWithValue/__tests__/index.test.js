import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import TextWithValue from "../src/TextWithValue";

describe("TextWithValue test cases", () => {
  test("should render without props ", () => {
    render(<TextWithValue />);
    expect(screen.getByText("Title")).toBeDefined();
  });
  test("should render with props ", () => {
    render(
      <TextWithValue
        title={"Text 123"}
        value={0}
        titleStyle={{}}
        valueStyle={{}}
      />
    );
    expect(screen.getByText("Text 123")).toBeDefined();
  });
});
