import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import TurnLocationNote from "../src/TurnLocationNote";

describe("TurnLocationNote test cases", () => {
  test("should render without props ", () => {
    render(<TurnLocationNote />);
  });
});
