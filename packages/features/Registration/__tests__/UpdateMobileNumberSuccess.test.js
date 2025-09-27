import React from "react";
import { UpdateMobileNumberSuccess } from "../src/screens/UpdateMobileNumberSuccess/UpdateMobileNumberSuccess";
import { render, screen } from "@testing-library/react-native";

describe("UpdateMobileNumberSuccess test cases", () => {
  test("should render without props", () => {
    render(<UpdateMobileNumberSuccess />);
    expect("Thank you for you request.").toBeDefined();
  });

  test("should render with props", () => {
    render(<UpdateMobileNumberSuccess navigation={{ navigate: jest.fn() }} />);
    expect("We will call you within 1 business day.").toBeDefined();
  });

  test("should show the button ", () => {
    render(<UpdateMobileNumberSuccess />);
    const doneBtn = screen.getByText("Done");
    expect(doneBtn).toBeTruthy();
  });
});
