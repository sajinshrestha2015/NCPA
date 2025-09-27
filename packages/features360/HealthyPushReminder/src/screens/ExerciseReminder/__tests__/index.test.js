import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import ExerciseReminder from "../ExerciseReminder";
import { NavigationContainer } from "@react-navigation/native";

describe("Exercise Reminder test cases", () => {
  test("should match snapshot ", () => {
    const screen = render(
      <NavigationContainer>
        <ExerciseReminder navigation={{ navigate: jest.fn() }} />
      </NavigationContainer>
    );
    expect(screen).toMatchSnapshot();
  });

  test("should work BACK BTN ", () => {
    const screen = render(
      <NavigationContainer>
        <ExerciseReminder
          navigation={{ navigate: jest.fn(), goBack: jest.fn() }}
        />
      </NavigationContainer>
    );
    const backBtn = screen.getByTestId("back-btn");

    fireEvent.press(backBtn);
  });
  test("should work send me reminder ", () => {
    const screen = render(
      <NavigationContainer>
        <ExerciseReminder
          navigation={{ navigate: jest.fn(), goBack: jest.fn() }}
        />
      </NavigationContainer>
    );
    const switchBtn = screen.getByTestId("switchID");

    fireEvent.press(switchBtn);
  });

  test("should work reminder frequency ", () => {
    const screen = render(
      <NavigationContainer>
        <ExerciseReminder
          navigation={{ navigate: jest.fn(), goBack: jest.fn() }}
        />
      </NavigationContainer>
    );
    // const switchBtn = screen.getByTestId("frequency-dateselector-date-input");

    // fireEvent.press(switchBtn);
  });
  test("should work save Btn ", () => {
    const screen = render(
      <NavigationContainer>
        <ExerciseReminder
          navigation={{ navigate: jest.fn(), goBack: jest.fn() }}
        />
      </NavigationContainer>
    );
    const saveBtn = screen.getByTestId("exerciseReminder-save-btn");

    fireEvent.press(saveBtn);
  });
});
