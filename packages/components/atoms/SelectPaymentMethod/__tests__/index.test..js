import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import SelectPaymentMethod from "../src/SelectPaymentMethod";
import { visa } from "../assets";

describe("SelectPaymentMethod test cases", () => {
  test("should render without props ", () => {
    render(<SelectPaymentMethod />);
    expect(screen.getByText("Payment Method")).toBeDefined();
  });
  test("should render with props ", () => {
    render(
      <SelectPaymentMethod
        customContainerStyle={{}}
        PayMethod={"Text 123"}
        icon={visa}
        onSelectRadio={() => {}}
        selected={false}
        styleIcon={{}}
      />
    );
    expect(screen.getByText("Text 123")).toBeDefined();
  });
  test("should simulate the functions", () => {
    const functionMock = jest.fn();
    render(
      <SelectPaymentMethod
        customContainerStyle={{}}
        PayMethod={"Text 123"}
        icon={visa}
        onSelectRadio={() => {
          functionMock();
        }}
        selected={true}
        styleIcon={{}}
      />
    );
    const card = screen.getByTestId("accordianSubList-radio-btn");
    fireEvent.press(card);
    expect(functionMock.mock.calls.length).toBe(1);
  });
});
