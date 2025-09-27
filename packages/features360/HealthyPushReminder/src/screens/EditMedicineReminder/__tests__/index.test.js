import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import EditMedicineReminder from "../EditMedicineReminder";
import { NavigationContainer } from "@react-navigation/native";

describe("EditDrinkWaterReminder test cases", () => {
  test("should match snapshot ", () => {
    const screen = render(
      <NavigationContainer>
        <EditMedicineReminder navigation={{ navigate: jest.fn() }} />
      </NavigationContainer>
    );
    expect(screen).toMatchSnapshot();
  });
  test("should work send me all medicine reminders toggle btn ", () => {
    const screen = render(
      <NavigationContainer>
        <EditMedicineReminder
          navigation={{ navigate: jest.fn(), goBack: jest.fn() }}
        />
      </NavigationContainer>
    );
    const switchBtn = screen.getByTestId("switchID");

    fireEvent.press(switchBtn);
  });

  test("should work BACK BTN ", () => {
    const screen = render(
      <NavigationContainer>
        <EditMedicineReminder
          navigation={{ navigate: jest.fn(), goBack: jest.fn() }}
        />
      </NavigationContainer>
    );
    const backBtn = screen.getByTestId("back-btn");

    fireEvent.press(backBtn);
  });
});
