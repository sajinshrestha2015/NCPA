import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import MedicineReminder from "../MedicineReminder";
import { NavigationContainer } from "@react-navigation/native";

describe("MedicineReminder test cases", () => {
  test("should match snapshot ", () => {
    const screen = render(
      <NavigationContainer>
        <MedicineReminder />
      </NavigationContainer>
    );
    expect(screen).toMatchSnapshot();
  });
  test("should work BACK BTN ", () => {
    const screen = render(
      <NavigationContainer>
        <MedicineReminder
          navigation={{ navigate: jest.fn(), goBack: jest.fn() }}
        />
      </NavigationContainer>
    );
    const backBtn = screen.getByTestId("back-btn");

    fireEvent.press(backBtn);
  });
});
