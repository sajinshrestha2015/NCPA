import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import RegionPopUp from "../src/RegionPopUp";
describe("RegionPopUp test cases", () => {
  test("should render without props ", () => {
    render(<RegionPopUp />);
    expect(screen.getByText("modalTitle")).toBeDefined();
  });
  test("should render with props ", () => {
    const functionMock = jest.fn();

    render(
      <RegionPopUp
        showModal={true}
        clickHandler={() => {}}
        showBackArrow={false}
        backHandler={() => {}}
        data={[]}
        location={true}
        modalTitle="Text 123"
        locationAccess={false}
        selected={false}
        onChangeRegion={(region) => {
          functionMock(region);
        }}
      />
    );
    const turnOnBtn = screen.getByText(/Current Location/);
    fireEvent.press(turnOnBtn);
    expect(functionMock.mock.calls.length).toBe(1);
    const openSetting = screen.getByText(/Location Services/);

    fireEvent.press(openSetting);
    expect(screen.getByText("Text 123")).toBeDefined();
    screen.rerender(
      <RegionPopUp
        showModal={true}
        clickHandler={() => {}}
        showBackArrow={false}
        backHandler={() => {}}
        data={[]}
        location={true}
        modalTitle="Text 123"
        locationAccess={true}
        selected={true}
        onChangeRegion={(region) => {
          functionMock(region);
        }}
      />
    );
  });
  test("should simulate the functions", () => {
    const functionMock = jest.fn();
    const functionMockOne = jest.fn();
    const functionMockTwo = jest.fn();
    const data = [{ name: "Pokhara" }];
    render(
      <RegionPopUp
        showModal={true}
        clickHandler={() => {
          functionMock();
        }}
        showBackArrow={true}
        backHandler={() => {
          functionMockOne();
        }}
        data={data}
        modalTitle="Text 123"
        locationAccess={true}
        selected={{ name: "Pokhara" }}
        onChangeRegion={(region) => {
          functionMockTwo();
        }}
      />
    );
    const turnOnBtn = screen.getByText(/Current Location/);
    fireEvent.press(turnOnBtn);
    expect(functionMockTwo.mock.calls.length).toBe(1);

    const allRegionBtn = screen.getByText(/All Regions/);
    fireEvent.press(allRegionBtn);
    expect(functionMockTwo.mock.calls.length).toBe(2);

    const backBtn = screen.getByTestId("customModal-back-btn");
    fireEvent.press(backBtn);
    expect(functionMockOne.mock.calls.length).toBe(1);

    const closeBtn = screen.getByTestId("customModal-close-btn");
    fireEvent.press(closeBtn);
    expect(functionMock.mock.calls.length).toBe(1);
    data.map((v, i) => {
      const anyRegion = screen.getByTestId("region-" + i);
      fireEvent.press(anyRegion);
      expect(functionMockTwo.mock.calls.length).toBe(i + 3);
    });
    screen.rerender(
      <RegionPopUp
        showModal={true}
        clickHandler={() => {
          functionMock();
        }}
        showBackArrow={true}
        backHandler={() => {
          functionMockOne();
        }}
        data={data}
        modalTitle="Text 123"
        locationAccess={false}
        selected={{ name: "po" }}
        onChangeRegion={(region) => {
          functionMockTwo();
        }}
      />
    );
  });
});
