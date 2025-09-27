import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import PathwayInformation from "../src/PathwayInformation";

describe("PathwayInformation test cases", () => {
  test("should render without props ", () => {
    render(<PathwayInformation />);
    expect(screen.getByText("title")).toBeDefined();
  });
  test("should render with props ", () => {
    render(
      <PathwayInformation
        title={"Text 123"}
        description={"description"}
        basicData={[]}
        standardData={[]}
        premiumData={[]}
        diamondData={[]}
        tier={""}
      />
    );
    expect(screen.getByText("Text 123")).toBeDefined();
  });
  test("should simulate the functions", () => {
    const functionMock = jest.fn();
    render(
      <PathwayInformation
        title={"Text 123"}
        description={"description"}
        basicData={[]}
        standardData={[]}
        premiumData={[]}
        diamondData={[]}
        tier={""}
      />
    );
    const card = screen.getByText("Text 123");
  });
});
