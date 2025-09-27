import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import EditDrinkWaterReminder, {
  disableReminder,
  enableReminder,
  insertNotificationTable,
  updateNotificationTable,
} from "../EditDrinkWaterReminder";
import { NavigationContainer } from "@react-navigation/native";

describe("EditDrinkWaterReminder test cases", () => {
  test("should match snapshot ", () => {
    const screen = render(
      <NavigationContainer>
        <EditDrinkWaterReminder
          navigation={{ navigate: jest.fn(), goBack: jest.fn() }}
        />
      </NavigationContainer>
    );
    expect(screen).toMatchSnapshot();
  });
  test("should match save btn ", () => {
    const screen = render(
      <NavigationContainer>
        <EditDrinkWaterReminder
          navigation={{ navigate: jest.fn(), goBack: jest.fn() }}
        />
      </NavigationContainer>
    );
    const saveBtn = screen.getByTestId("editdrinkwater-save-btn");
    fireEvent.press(saveBtn);
  });
  test("should match back btn ", () => {
    const screen = render(
      <NavigationContainer>
        <EditDrinkWaterReminder
          navigation={{ navigate: jest.fn(), goBack: jest.fn() }}
        />
      </NavigationContainer>
    );
    const backBtn = screen.getByTestId("back-btn");

    fireEvent.press(backBtn);
  });
  test("disableReminder function", () => {
    disableReminder(1, { username: "" });
  });
  test("enableReminder function", () => {
    enableReminder({ id: "" }, "121", jest.fn(), { username: "" });
  });
  test("insertNotificationTable function", () => {
    insertNotificationTable(
      { username: "" },
      ["2023-03-25 23:15:12", "2023-03-26 23:15:12"],
      "day",
      jest.fn()
    );
  });
  test("updateNotificationTable function", () => {
    updateNotificationTable(
      { username: "" },
      ["2023-03-25 23:15:12", "2023-03-26 23:15:12"],
      "day",

      "123",
      jest.fn(),
      { username: "" },
      jest.fn(),
      jest.fn()
    );
  });
});
