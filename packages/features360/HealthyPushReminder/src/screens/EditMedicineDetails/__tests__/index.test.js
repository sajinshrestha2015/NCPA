import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import EditMedicineDetails from "../EditMedicineDetails";
import { NavigationContainer } from "@react-navigation/native";

describe("EditDrinkWaterReminder test cases", () => {
  test("should match snapshot ", () => {
    const screen = render(
      <NavigationContainer>
        <EditMedicineDetails navigation={{ navigate: jest.fn() }} />
      </NavigationContainer>
    );
    expect(screen).toMatchSnapshot();
    const secondaryBtn = screen.getByTestId("SecondaryButton");
    fireEvent.press(secondaryBtn);
  });
  test("should match back btn ", () => {
    const screen = render(
      <NavigationContainer>
        <EditMedicineDetails
          navigation={{ navigate: jest.fn(), goBack: jest.fn() }}
        />
      </NavigationContainer>
    );
    const backBtn = screen.getByTestId("back-btn");

    fireEvent.press(backBtn);
  });
  test("should match snapshot ", () => {
    const screen = render(
      <NavigationContainer>
        <EditMedicineDetails navigation={{ navigate: jest.fn() }} />
      </NavigationContainer>
    );
    const medicationNameInput = screen.getByTestId(
      "editMedicineReminder-medicationName-input"
    );
    fireEvent(medicationNameInput, "onChangeText", "hello");
    const SwitchToggle = screen.getByTestId("switchID");
    fireEvent.press(SwitchToggle);
    const medicationStrengthInput = screen.getByTestId(
      "editMedicineReminder-strength-input"
    );
    fireEvent(medicationStrengthInput, "onChangeText", "hello");
    const medicationIntakeInstructionInput = screen.getByTestId(
      "editMedicineReminder-intake-instruction-input"
    );
    //     {"PrimaryButton"}
    // {"WhiteReversed"}
    // {"SecondaryButton"}
    fireEvent(medicationIntakeInstructionInput, "onChangeText", "hello");
    const primaryBtn = screen.getByTestId("PrimaryButton");
    fireEvent.press(primaryBtn);
  });
});
