import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import SearchByInput from "../src/SearchByInput";
import { Platform } from "react-native";
jest.mock("react-native/Libraries/Utilities/Platform", () => {
  return {
    OS: "ios",
    select: (obj) => obj.ios,
  };
});
describe("SearchByInput test cases", () => {
  test("should render without props ", () => {
    jest.spyOn(console, "log").mockImplementation(() => {});
    render(<SearchByInput />);
    const searchByInput = screen.getByTestId("searchByInput-input");
    fireEvent.changeText(searchByInput, "Rahul");
    expect(console.log).toHaveBeenCalled();
  });
  test("should render with props ", () => {
    render(
      <SearchByInput
        customContainerStyle={{}}
        value={"Search by Medical Institutions2"}
        onTextChange={() => {}}
        placeholder={""}
      />
    );
  });
  test("should simulate the functions", () => {
    Platform.OS = "android";
    const functionMock = jest.fn();

    render(
      <SearchByInput
        customContainerStyle={{}}
        placeholder={"Search by Medical Institutions1"}
        onChangeTextForSearch={() => {
          functionMock();
        }}
        value={"Search by Medical Institutions2"}
      />
    );
    const searchByInput = screen.getByTestId("searchByInput-input");
    fireEvent.changeText(searchByInput, "Rahul");
    expect(functionMock.mock.calls.length).toBe(1);
    // const closeBtn = screen.getByTestId("searchByInput-close-btn");
    // fireEvent.press(closeBtn);
    // expect(functionMock.mock.calls.length).toBe(2);
    screen.rerender(
      <SearchByInput
        customContainerStyle={{}}
        placeholder={"Search by Medical Institutions1"}
        onChangeTextForSearch={() => functionMock()}
        value={"Search by Medical Institutions2"}
      />
    );
  });
});
