import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import { Modal } from "../src/Modal/Modal";

describe("Modal test cases", () => {
  test("should render without props ", () => {
    jest.spyOn(console, "log").mockImplementation(() => {});
    render(<Modal showBackButton={true} showCloseButton={true} />);

    const back = screen.getByTestId("customModal-back-btn");
    fireEvent.press(back);
    expect(console.log).toHaveBeenCalled();
    const close = screen.getByTestId("customModal-close-btn");
    fireEvent.press(close);
    expect(console.log).toHaveBeenCalled();

    const backdrop = screen.getByTestId("customModal-backdrop-btn");
    fireEvent(backdrop, "onBackdropPress");
    expect(console.log).toHaveBeenCalled();
  });
  test("should render with props ", () => {
    render(<Modal title={"Text 123"} />);
    expect(screen.getByText("Text 123")).toBeDefined();
  });
  test("should simulate the functions", () => {
    const functionMock = jest.fn();
    render(
      <Modal
        title={"Text 123"}
        onPressBack={() => functionMock()}
        onPressClose={() => functionMock()}
        onPressBackdrop={() => functionMock()}
        showBackButton={true}
        showCloseButton={true}
      />
    );
    const back = screen.getByTestId("customModal-back-btn");
    fireEvent.press(back);
    expect(functionMock.mock.calls.length).toBe(1);
    const close = screen.getByTestId("customModal-close-btn");
    fireEvent.press(close);
    expect(functionMock.mock.calls.length).toBe(2);
  });
});
