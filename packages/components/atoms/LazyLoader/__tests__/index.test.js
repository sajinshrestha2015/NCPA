import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import LazyLoader from "../src/LazyLoader";

describe("LazyLoader test cases", () => {
  test("should render without props ", () => {
    render(<LazyLoader />);
  });
});
