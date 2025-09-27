import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import DropDownInputModal from "../src/DropDownInputModal";

describe("DropDownInputModal test cases", () => {
  test("should render without props ", () => {
    render(<DropDownInputModal />);
    expect(screen.getByText("Text")).toBeDefined();
  });
  test("should render without props ", () => {
    render(<DropDownInputModal type="" />);
    // expect(screen.getByText("Text")).toBeDefined();
  });
  test("should render with props ", () => {
    render(
      <DropDownInputModal
        label={"Text 123"}
        data={[]}
        value={"Current Location"}
        onSelect={() => {}}
        disabled={true}
        errMsg="Error"
      />
    );
    expect(screen.getByText("Text 123")).toBeDefined();
    screen.rerender(
      <DropDownInputModal
        label={"Text 123"}
        data={[]}
        value={""}
        onSelect={() => {}}
        disabled={false}
        errMsg="Error"
      />
    );
  });
  test("should simulate the functions select from modal", () => {
    const functionMock = jest.fn();
    const screen = render(
      <DropDownInputModal
        label={"Text 123"}
        data={[{ name: "qwerty" }]}
        value={""}
        onSelect={() => {
          functionMock();
        }}
      />
    );
    const card = screen.getByTestId("myDropdown");
    fireEvent.press(card);
    screen.rerender(
      <DropDownInputModal
        label={"Text 123"}
        data={[{ name: "qwerty" }]}
        value={""}
        onSelect={() => {
          functionMock();
        }}
      />
    );

    const selectBtn = screen.getByText("qwerty");
    fireEvent.press(selectBtn);

    expect(functionMock.mock.calls.length).toBe(1);
  });
  test("should simulate the functions close modal", () => {
    const functionMock = jest.fn();
    render(
      <DropDownInputModal
        label={"Text 123"}
        data={[{ name: "qwerty" }]}
        value={"a"}
        onSelect={() => {
          functionMock();
        }}
      />
    );
    const card = screen.getByTestId("myDropdown");
    fireEvent.press(card);
    screen.rerender(
      <DropDownInputModal
        label={"Text 123"}
        data={[{ name: "qwerty" }]}
        value={""}
        onSelect={() => {
          functionMock();
        }}
      />
    );

    const closeBtn = screen.getByTestId("customModal-close-btn");
    fireEvent.press(closeBtn);
  });
});
