import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import HealthyPushReminderList from "../HealthyPushReminderList";
import { NavigationContainer } from "@react-navigation/native";

describe("HealthyPushReminderList test cases", () => {
  test("should match snapshot ", () => {
    const screen = render(
      <NavigationContainer>
        <HealthyPushReminderList />
      </NavigationContainer>
    );
    expect(screen).toMatchSnapshot();
  });
  test("should work navigation ", () => {
    const screen = render(
      <NavigationContainer>
        <HealthyPushReminderList
          navigation={{
            navigate: jest.fn(),
          }}
        />
      </NavigationContainer>
    );
    const exerciseBtn = screen.getByTestId("exercise-btn");
    fireEvent.press(exerciseBtn);
    const standupWalkBtn = screen.getByTestId("standupWalk-btn");
    fireEvent.press(standupWalkBtn);
    const drinkWaterBtn = screen.getByTestId("drinkWater-btn");
    fireEvent.press(drinkWaterBtn);
    const medicineIntakeBtn = screen.getByTestId("medicineIntake-btn");
    fireEvent.press(medicineIntakeBtn);
  });
  // test("should work refresh control ", () => {
  //   const screen = render(
  //     <NavigationContainer>
  //       <HealthyPushReminderList
  //         navigation={{
  //           navigate: jest.fn(),
  //         }}
  //       />
  //     </NavigationContainer>
  //   );
  //   const refreshControlBtn = screen.getByTestId(
  //     "healthyPushReminder-refresh-control"
  //   );
  //   fireEvent(refreshControlBtn, "onRefresh");
  // });
});
