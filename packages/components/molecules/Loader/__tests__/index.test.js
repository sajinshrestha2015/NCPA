import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import Loader from "../src/Loader";

describe("Loader test cases", () => {
  test("should render without props ", () => {
    render(<Loader />);
  });
});
