import React from "react";
import { render, screen } from "@testing-library/react-native";
import StickyCard from "../src/StickyCard";

describe("stickycard test cases", () => {
  test("should render without props ", () => {
    render(<StickyCard />);
    expect(screen.getByText("Sticky card")).toBeDefined();
  });
  test("should render with props ", () => {
    render(<StickyCard text={"Sticky Card"} />);
    expect(screen.getByText("Sticky Card")).toBeDefined();
  });

  test("should render with props ", () => {
    render(<StickyCard value={"Sticky value"} />);
    expect(screen.getByText("Sticky value")).toBeDefined();
  });
});
