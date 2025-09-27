import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import CustomModal from "../src/CustomModal";

describe("CustomModal test cases", () => {
  test("should render without props ", () => {
    const screen = render(<CustomModal />);
    expect(screen).toMatchSnapshot();
  });
});
