import React from "react";
import { render, screen } from "@testing-library/react-native";
import LifeCardV from "../src/LifeCardV";
describe("LifeCardVertical", () => {
  test("should render without props ", () => {
    render(<LifeCardV />);
  });
  test("should render with props ", () => {
    render(<LifeCardV 
        showModal={true}
        clickHandler={() => {}}
        imageURL = ''
        animationType = "slide"
        type = ""
    />)
    expect(screen.getByTestId("lifeCardV-container")).toBe();
  })
});
